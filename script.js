const markdownInput = document.getElementById("markdownInput");
const preview = document.getElementById("preview");

// Render Markdown live
markdownInput.addEventListener("input", () => {
    const markdownText = markdownInput.value;
    preview.innerHTML = marked.parse(markdownText);
});

// Sample starter text
markdownInput.value = `# Welcome to Markdown Editor

- Type Markdown on the left
- See live preview on the right

**Examples:**

\`\`\`javascript
console.log("Hello World!");
\`\`\`

> This is a blockquote

[OpenAI](https://openai.com)
`;

preview.innerHTML = marked.parse(markdownInput.value);
