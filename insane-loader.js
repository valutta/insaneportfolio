module.exports = function (source) {
    const options = this.getOptions();
    const { defines } = options;

    let newSource = source;

    // Sort keys by length descending to avoid partial matches (e.g., matching 'cc' before 'ccc')
    const sortedKeys = Object.keys(defines).sort((a, b) => b.length - a.length);

    for (const key of sortedKeys) {
        const value = defines[key];
        // Use a regex to match the key as a whole word
        // We want to replace it only if it's not inside a string or property name, but for "disgusting" code, 
        // a simple word-boundary replacement is often what's intended for a satirical project.
        // However, to make it actually work as a "define", we replace word boundaries.
        const regex = new RegExp(`\\b${key}\\b`, 'g');
        newSource = newSource.replace(regex, value);
    }

    return newSource;
};
