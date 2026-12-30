import { relative, resolve, sep } from "node:path";
import {
  callName,
  enclosingRule,
  isNullable,
  isRuleDisabled,
  isRuleProperty,
  isSmallSequenceElement,
  isStaticDsl,
  isStaticKeywordCall,
  memberName,
  referencedSymbols,
  report,
  rule,
  ruleName,
  unwrap,
} from "../helpers.js";
import {
  keywordInlineSymbols,
  projectPrecedenceSymbols,
  rootMetadataSymbols,
  usedOutsideFile,
} from "../helpers/project-metadata.js";

const optionalValue = (node) =>
  callName(node) === "optional" && node.arguments.length === 1 ? node.arguments[0] : null;
const keyword = (node) => memberName(node)?.startsWith("_kw_") || isStaticKeywordCall(node);
const keywordToken = (node) =>
  keyword(node) ||
  (node?.type === "Literal" && typeof node.value === "string" && /^[a-z]/i.test(node.value));

function blockSuffixParts(body) {
  if (body.arguments.length !== 3) return null;
  const [options, qualifier, block] = body.arguments;
  const parts = [optionalValue(options), optionalValue(qualifier), block];
  const [optionsName, qualifierName, blockName] = parts.map(memberName);
  return optionsName?.startsWith("_") &&
    !optionsName.startsWith("__") &&
    qualifierName?.startsWith("__") &&
    blockName &&
    !blockName.startsWith("_") &&
    parts.every((part) => !part.optional)
    ? { optionsName, qualifierName, blockName }
    : null;
}

function canInlineBlockSuffix(context, property, owner, use, parts, properties, references) {
  const name = ruleName(property);
  const ownerName = ruleName(owner);
  const caller = owner.value.body;
  if (
    !ownerName.startsWith("_") ||
    callName(caller) !== "seq" ||
    caller.arguments.length < 2 ||
    caller.arguments.at(-1) !== use ||
    use.optional ||
    !isStaticDsl(caller)
  )
    return false;

  const entries = property.parent.properties;
  const local = new Map(entries.map((entry) => [ruleName(entry), entry]));
  const qualifier = local.get(parts.qualifierName);
  const block = local.get(parts.blockName);
  const blockBody = unwrap(block?.value.body);
  if (
    entries.some((entry) => !ruleName(entry) || entry.computed) ||
    local.size !== entries.length ||
    !qualifier ||
    !isRuleProperty(qualifier) ||
    !isStaticDsl(qualifier.value.body) ||
    (block &&
      (!blockBody ||
        !isStaticDsl(block.value.body) ||
        isNullable(block.value.body) ||
        blockBody.type === "Literal" ||
        ["token", "token.immediate", "kw"].includes(callName(blockBody)))) ||
    [property, owner, qualifier].some(
      (entry) => entry.value.async || entry.value.params.length !== 1,
    )
  )
    return false;

  const boundaries = new Set([name, ownerName]);
  const inline = keywordInlineSymbols(context);
  const restricted = rootMetadataSymbols(context, [
    "conflicts",
    "precedences",
    "supertypes",
    "externals",
    "extras",
    "word",
  ]);
  for (const symbol of projectPrecedenceSymbols(context)) restricted.add(symbol);
  if (
    [...boundaries].some((symbol) => inline.has(symbol) || restricted.has(symbol)) ||
    Object.values(parts).some((symbol) => inline.has(symbol)) ||
    (references.get(ownerName) ?? []).some((reference) => !enclosingRule(reference)) ||
    properties.some(
      (entry) => entry !== property && entry !== owner && boundaries.has(ruleName(entry)),
    ) ||
    [property, owner, property.value.body, caller].some((node) => hasDisabledPart(context, node))
  )
    return false;

  const [directory, ...file] = relative(context.cwd, resolve(context.cwd, context.filename)).split(
    sep,
  );
  const sourceDirectories = file.length && directory !== ".." ? [directory] : [];
  return !usedOutsideFile(
    context,
    (tokens) => tokens.some((token) => boundaries.has(token.replace(/^(["'`])(.*)\1$/, "$2"))),
    { sourceDirectories },
  );
}

function hasDisabledPart(context, node) {
  return (
    isRuleDisabled(context, node) ||
    (node.type === "CallExpression" &&
      node.arguments.some((argument) => hasDisabledPart(context, argument)))
  );
}

function isNamedAlias(node, matchesSource) {
  if (callName(node) !== "alias" || node.arguments.length !== 2) return false;
  const [source, alias] = node.arguments;
  const target = memberName(alias);
  return matchesSource(source) && target && !target.startsWith("_");
}

function isOrderedListChoiceArm(property, use, owner, localRules) {
  const prefix = owner.value.body;
  const choice = use.parent;
  if (
    !ruleName(owner).startsWith("__") ||
    callName(prefix) !== "seq" ||
    prefix.arguments.length !== 2 ||
    !keywordToken(prefix.arguments[0]) ||
    prefix.arguments[1] !== choice ||
    callName(choice) !== "choice" ||
    choice.arguments.length < 2 ||
    !choice.arguments.includes(use)
  )
    return false;

  const [marker, list, ...phrases] = property.value.body.arguments;
  const listName = memberName(list);
  const phrase = (node) => memberName(node) && !keywordToken(node);
  if (
    !isNamedAlias(optionalValue(marker), keywordToken) ||
    !listName?.startsWith("__") ||
    phrases.length < 2 ||
    !phrases.every((part) => {
      const node = optionalValue(part);
      return phrase(node) || isNamedAlias(node, phrase);
    })
  )
    return false;

  const entries = property.parent.properties;
  if (
    new Set(entries.map(ruleName)).size !== entries.length ||
    [property, owner].some((entry) => entry.value.async || entry.value.params.length !== 1)
  )
    return false;

  let sequence = localRules.get(listName);
  if (!sequence || sequence.parent.async || sequence.parent.params.length !== 1) return false;
  if (callName(sequence) === "prec.right") {
    const [first] = sequence.arguments;
    const staticPrecedence =
      first?.type === "Literal" && ["number", "string"].includes(typeof first.value);
    if (sequence.arguments.length !== 1 && (sequence.arguments.length !== 2 || !staticPrecedence))
      return false;
    sequence = sequence.arguments.at(-1);
  }
  if (callName(sequence) !== "seq" || sequence.arguments.length !== 2) return false;
  const [item, tail] = sequence.arguments;
  return (
    (memberName(item) ||
      isNamedAlias(item, memberName) ||
      (callName(item) === "field" &&
        item.arguments.length === 2 &&
        typeof item.arguments[0].value === "string" &&
        memberName(item.arguments[1]))) &&
    !referencedSymbols(item).includes(listName) &&
    memberName(optionalValue(tail)) === listName
  );
}

function isOptionalSelectorChoiceArm(context, body, use, owner, localRules) {
  const ownerName = ruleName(owner);
  const prefix = owner.value.body;
  const choice = use.parent;
  if (
    !ownerName.startsWith("__") ||
    !ownerName.endsWith("_prefix") ||
    callName(prefix) !== "seq" ||
    prefix.arguments.length !== 2 ||
    !keyword(prefix.arguments[0]) ||
    optionalValue(prefix.arguments[1]) !== choice ||
    callName(choice) !== "choice" ||
    choice.arguments.length < 2 ||
    !choice.arguments.includes(use)
  )
    return false;

  const [head, selector, group, tail] = body.arguments;
  const marker = optionalValue(head);
  const selectorName = memberName(selector);
  const groupName = memberName(group);
  const tailName = memberName(optionalValue(tail));
  if (
    !keyword(marker) ||
    !selectorName?.startsWith("_") ||
    selectorName.startsWith("__") ||
    !selectorName.endsWith("_selector") ||
    !groupName?.startsWith("__") ||
    !tailName?.startsWith("__") ||
    groupName === tailName
  )
    return false;

  if (!localRules.has(groupName)) return false;
  const continuation = localRules.get(tailName);
  const continuationSequence =
    callName(continuation) === "prec.right" && continuation.arguments.length === 1
      ? continuation.arguments[0]
      : continuation;
  if (callName(continuationSequence) !== "seq" || continuationSequence.arguments.length !== 4)
    return false;
  const [again, nextSelector, nextGroup, nextTail] = continuationSequence.arguments;
  return (
    keyword(again) &&
    context.sourceCode.getText(marker) === context.sourceCode.getText(again) &&
    memberName(nextSelector) === selectorName &&
    memberName(nextGroup) === groupName &&
    memberName(optionalValue(nextTail)) === tailName
  );
}

function isRequiredListBodyTail(body, use, owner, localRules) {
  const ownerName = ruleName(owner);
  const sequence = owner.value.body;
  if (
    !ownerName.startsWith("__") ||
    !ownerName.endsWith("_statement_body") ||
    callName(sequence) !== "seq" ||
    sequence.arguments.length !== 2 ||
    sequence.arguments[1] !== use
  )
    return false;

  const prefix = memberName(sequence.arguments[0]);
  const list = memberName(body.arguments[0]);
  const phrase = memberName(optionalValue(body.arguments[1]));
  if (
    !prefix?.startsWith("__") ||
    !prefix.endsWith("_prefix") ||
    !localRules.has(prefix) ||
    !list?.startsWith("__") ||
    list === prefix ||
    !phrase ||
    phrase.startsWith("_") ||
    !phrase.endsWith("_phrase")
  )
    return false;

  const repetition = localRules.get(list);
  if (callName(repetition) !== "prec.right" || repetition.arguments.length !== 1) return false;
  const items = repetition.arguments[0];
  if (callName(items) !== "seq" || items.arguments.length !== 2) return false;
  const [field, tail] = items.arguments;
  return (
    callName(field) === "field" &&
    field.arguments.length === 2 &&
    field.arguments[0].type === "Literal" &&
    typeof field.arguments[0].value === "string" &&
    Boolean(field.arguments[0].value) &&
    memberName(field.arguments[1]) !== null &&
    memberName(optionalValue(tail)) === list
  );
}

function requiredChoiceArmHead(body, use, owner, localRules) {
  const wrapper = owner.value.body;
  const arm = use.parent;
  if (
    ruleName(owner).startsWith("_") ||
    callName(wrapper) !== "prec.right" ||
    wrapper.arguments.length !== 1 ||
    callName(arm) !== "seq" ||
    arm.arguments.length !== 2 ||
    arm.arguments[1] !== use
  )
    return null;

  const statement = wrapper.arguments[0];
  if (
    callName(statement) !== "seq" ||
    statement.arguments.length !== 2 ||
    !keyword(statement.arguments[0])
  )
    return null;

  let choices = arm;
  while (callName(choices.parent) === "choice" && choices.parent.arguments.length > 1)
    choices = choices.parent;
  if (choices === arm || choices !== statement.arguments[1]) return null;

  const head = memberName(arm.arguments[0]);
  const [object, clause, action] = body.arguments;
  const tail = memberName(optionalValue(clause));
  if (
    !head?.startsWith("__") ||
    !head.endsWith("_head") ||
    !localRules.has(head) ||
    callName(object) !== "field" ||
    object.arguments.length !== 2 ||
    object.arguments[0].type !== "Literal" ||
    object.arguments[0].value !== "object" ||
    !memberName(object.arguments[1]) ||
    !tail?.startsWith("__") ||
    tail === head ||
    !localRules.has(tail) ||
    callName(action) !== "choice" ||
    action.arguments.length !== 2 ||
    memberName(action.arguments[1]) !== "_statement"
  )
    return null;

  const localAction = memberName(action.arguments[0]);
  return localAction?.startsWith("__") &&
    localAction !== head &&
    localAction !== tail &&
    localRules.has(localAction)
    ? head
    : null;
}

function canInlinePrivateBody(context, property, owner, localRules, references, extraSymbols) {
  const body = property.value.body;
  const sequence = owner.value.body;
  if (
    property.parent.properties.some((entry) => entry.type === "SpreadElement" || entry.computed) ||
    !isStaticDsl(sequence) ||
    !isStaticDsl(body)
  )
    return false;

  if (
    isRuleDisabled(context, property) ||
    isRuleDisabled(context, owner) ||
    hasDisabledPart(context, sequence) ||
    hasDisabledPart(context, body)
  )
    return false;

  const name = ruleName(property);
  const ownerName = ruleName(owner);
  const restricted = rootMetadataSymbols(context, [
    "inline",
    "conflicts",
    "precedences",
    "supertypes",
    "externals",
    "extras",
    "word",
  ]);
  for (const symbol of projectPrecedenceSymbols(context)) restricted.add(symbol);
  if (
    restricted.has(name) ||
    restricted.has(ownerName) ||
    (references.get(ownerName) ?? []).some((reference) => !enclosingRule(reference)) ||
    usedOutsideFile(context, name)
  )
    return false;

  const seen = new Set();
  const recursive = (symbol) => {
    if (symbol === name || symbol === ownerName) return true;
    if (seen.has(symbol)) return false;
    seen.add(symbol);
    const dependency = localRules.get(symbol);
    return (
      dependency && (!isStaticDsl(dependency) || referencedSymbols(dependency).some(recursive))
    );
  };
  return ![...referencedSymbols(body), ...extraSymbols].some(recursive);
}

export const singleUseSequence = rule((context) => {
  const properties = [];
  const references = new Map();
  let dynamicReference = false;
  let passedRuleObject = false;
  return {
    Property(node) {
      if (isRuleProperty(node)) properties.push(node);
    },
    Identifier(node) {
      if (node.name !== "$") return;
      const parent = node.parent;
      if (parent.params?.includes(node)) return;
      if (
        parent.type === "MemberExpression" &&
        (parent.object === node || (!parent.computed && parent.property === node))
      )
        return;
      passedRuleObject = true;
    },
    MemberExpression(node) {
      const name = memberName(node);
      if (!name) {
        if (node.computed && node.object.type === "Identifier" && node.object.name === "$")
          dynamicReference = true;
        return;
      }
      const uses = references.get(name) ?? [];
      uses.push(node);
      references.set(name, uses);
    },
    "Program:exit"() {
      for (const property of properties) {
        const name = ruleName(property);
        const body = property.value.body;
        if (!name.startsWith("__") || callName(body) !== "seq") continue;
        const privateBody = name.endsWith("_body");
        const selectorBody = privateBody && body.arguments.length === 4;
        const listTailBody = privateBody && body.arguments.length === 2;
        const choiceArmBody = privateBody && body.arguments.length === 3;
        const orderedListBody = body.arguments.length >= 4;
        const smallSequence =
          !privateBody &&
          body.arguments.length >= 2 &&
          body.arguments.length <= 3 &&
          body.arguments.every(isSmallSequenceElement);
        const blockSuffix = blockSuffixParts(body);
        if (!blockSuffix && !smallSequence && !orderedListBody && !listTailBody && !choiceArmBody)
          continue;
        const uses = references.get(name) ?? [];
        if (uses.length !== 1) continue;
        const use = uses[0];
        const owner = enclosingRule(use);
        if (!owner || owner === property || owner.parent !== property.parent) continue;
        if (blockSuffix) {
          if (
            dynamicReference ||
            passedRuleObject ||
            !canInlineBlockSuffix(
              context,
              property,
              owner,
              use,
              blockSuffix,
              properties,
              references,
            )
          )
            continue;
          report(
            context,
            property,
            "single-use-sequence",
            `${name} has one direct trailing use in ${ruleName(owner)} after its header. Try adding ${name} to grammar.inline to expand the ordered optional modifiers before the named body. Compare parser metrics and complete valid and recovery trees.`,
          );
          continue;
        }
        if (!smallSequence) {
          if (dynamicReference) continue;
          const localRules = new Map(
            properties
              .filter((other) => other.parent === property.parent)
              .map((other) => [ruleName(other), other.value.body]),
          );
          if (orderedListBody && isOrderedListChoiceArm(property, use, owner, localRules)) {
            const extraSymbols = referencedSymbols(owner.value.body).filter(
              (symbol) => symbol !== name,
            );
            if (
              !canInlinePrivateBody(
                context,
                property,
                owner,
                localRules,
                references,
                extraSymbols,
              ) ||
              usedOutsideFile(context, ruleName(owner), { wholeName: true })
            )
              continue;
            report(
              context,
              property,
              "single-use-sequence",
              `${name} has one unaliased arm in the required choice in ${ruleName(owner)}. Try inlining the sequence there, keeping the optional keyword alias, recursive list, phrase order and choice order intact. Compare parser metrics and valid and recovery trees.`,
            );
            continue;
          }
          const choiceHead = choiceArmBody
            ? requiredChoiceArmHead(body, use, owner, localRules)
            : null;
          const matches = selectorBody
            ? isOptionalSelectorChoiceArm(context, body, use, owner, localRules)
            : listTailBody
              ? isRequiredListBodyTail(body, use, owner, localRules)
              : choiceHead !== null;
          if (!matches) continue;
          const extraSymbols = listTailBody
            ? [memberName(owner.value.body.arguments[0])]
            : choiceHead
              ? [choiceHead]
              : [];
          if (!canInlinePrivateBody(context, property, owner, localRules, references, extraSymbols))
            continue;
        }
        if (["alias", "field"].includes(callName(use.parent))) continue;
        let lexical = false;
        for (
          let ancestor = use.parent;
          ancestor && ancestor !== owner;
          ancestor = ancestor.parent
        ) {
          if (["token", "token.immediate"].includes(callName(ancestor))) lexical = true;
        }
        if (lexical) continue;
        report(
          context,
          property,
          "single-use-sequence",
          selectorBody
            ? `${name} has one unaliased choice-arm use in ${ruleName(owner)}; try inlining the optional marker, shared selector, field group and recursive continuation inside the existing optional choice. Preserve field scope, keyword tokens and branch order, then compare parser metrics, parsing speed and complete valid and recovery trees.`
            : listTailBody
              ? `${name} is the sole unaliased tail of ${ruleName(owner)}; try inlining its required field list and optional phrase while retaining the separate prefix and statement body. Preserve field scope and optionality, then compare parser metrics, parsing speed and complete valid and recovery trees.`
              : choiceArmBody
                ? `${name} has one unaliased choice-arm use in ${ruleName(owner)}; try inlining its required object field, optional clause, and action choice after the retained private head. Preserve field scope and branch order, then compare parser metrics, parsing speed and complete valid and recovery trees.`
                : `${name} has one unaliased local use in ${ruleName(owner)}; try inlining this small sequence. Check external references, then measure parser size and validate trees.`,
        );
      }
    },
  };
}, "Suggest measuring inlining of small, locally single-use private sequences");
