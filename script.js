document.addEventListener("DOMContentLoaded", () => {

    const key = document.getElementById("key");
    const input = document.getElementById("inputText");
    const output = document.getElementById("outputText");
    const logArea = document.getElementById("log");

    const encryptBtn = document.getElementById("encryptBtn");
    const decryptBtn = document.getElementById("decryptBtn");
    const clearBtn = document.getElementById("clearBtn");
    const copyBtn = document.getElementById("copyBtn");
    const downloadBtn = document.getElementById("downloadBtn");

    function cipher(text, shift) {
        return [...text].map(char => {
            if (/[a-z]/i.test(char)) {
                const base = char === char.toUpperCase() ? 65 : 97;
                return String.fromCharCode(
                    (char.charCodeAt(0) - base + shift + 26) % 26 + base
                );
            }
            return char;
        }).join("");
    }

    function process(type) {
        const shift = parseInt(key.value);

        if (isNaN(shift)) {
            log("Invalid key.");
            return;
        }

        if (!input.value.trim()) {
            log("No input provided.");
            return;
        }

        const result = cipher(input.value, type === "encrypt" ? shift : -shift);
        output.value = result;

        log(`${type.toUpperCase()} completed using key ${shift}`);
    }

    function log(message) {
        const time = new Date().toLocaleTimeString();
        logArea.value += `[${time}] ${message}\n`;
        logArea.scrollTop = logArea.scrollHeight;
    }

    function clearAll() {
        key.value = "";
        input.value = "";
        output.value = "";
        log("System reset.");
    }

    function copyText() {
        if (!output.value) return log("Nothing to copy.");

        navigator.clipboard.writeText(output.value)
            .then(() => log("Copied to clipboard."));
    }

    function downloadText() {
        if (!output.value) return log("Nothing to download.");

        const blob = new Blob([output.value], { type: "text/plain" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = "cipher-output.txt";
        link.click();

        log("File downloaded.");
    }

    encryptBtn.onclick = () => process("encrypt");
    decryptBtn.onclick = () => process("decrypt");
    clearBtn.onclick = clearAll;
    copyBtn.onclick = copyText;
    downloadBtn.onclick = downloadText;

});