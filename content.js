/**
 * Recursively walks the DOM and replaces text within text nodes.
 * @param {Node} node The starting DOM node.
 */
function walk(node) {
    let child, next;

    switch (node.nodeType) {
        case 1:
        case 9:
        case 11:
            child = node.firstChild;
            while (child) {
                next = child.nextSibling;
                walk(child);
                child = next;
            }
            break;

        case 3:
            replaceText(node);
            break;
    }
}

/**
 * Performs the actual text replacements on a text node.
 * @param {Text} textNode The text node to modify.
 */
function replaceText(textNode) {
    let text = textNode.nodeValue;

    // Replace all emdashes (—) and en dashes (–) with normal dashes (-)
    text = text.replace(/—/g, '-');
    text = text.replace(/–/g, '-');

    // Replace all 'delve' usages with 'dig' (case-insensitive)
    text = text.replace(/\bdelve\b/gi, function(match) {
        if (match[0] === match[0].toUpperCase()) {
            return 'Dig' + match.slice(4);
        }
        return 'dig' + match.slice(4);
    });

    // Replace all recognized Unicode Emojis with a standard bullet (•)
    const emojiBulletsRegex = /\p{Emoji}/gu;
    text = text.replace(emojiBulletsRegex, '•');


    if (text !== textNode.nodeValue) {
        textNode.nodeValue = text;
    }
}
walk(document.body);