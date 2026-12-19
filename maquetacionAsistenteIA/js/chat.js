const CHAT_URL = "/api/chat";
const REQUEST_TIMEOUT_MS = 35_000;

const form = document.querySelector("#chat-form");
const messageInput = document.querySelector("#message");
const modelSelect = document.querySelector("#chat-model");
const modelStatus = document.querySelector("#chat-model-status");
const retryModels = document.querySelector("#chat-reload-models");
const sendButton = document.querySelector("#chat-send");
const messages = document.querySelector("#chat-messages");
const counter = document.querySelector("#chat-count");
const chatStatus = document.querySelector("#chat-status");
const chatError = document.querySelector("#chat-error");

let maxMessageLength = 1000;
let sending = false;
let loadingModels = false;

async function requestChat(options = {}) {
    let response;
    try {
        response = await fetch(CHAT_URL, {
            ...options,
            signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        });
    } catch {
        throw new Error("No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo.");
    }

    // El firewall puede devolver un 429 sin un cuerpo JSON.
    const data = await response.json().catch(() => null);
    if (!response.ok) {
        const errorMessage = typeof data?.error === "string" ? data.error : "";
        if (response.status === 429) {
            throw new Error(errorMessage || "Se alcanzó el límite de consultas. Espera un minuto e inténtalo de nuevo.");
        }
        if (response.status === 404) {
            throw new Error("El servicio de chat todavía no está disponible en este sitio.");
        }
        throw new Error(errorMessage || "No pudimos completar la consulta. Intenta de nuevo en unos minutos.");
    }
    if (!data || typeof data !== "object") {
        throw new Error("El servidor devolvió una respuesta que no pudimos leer.");
    }
    return data;
}

function updateCounter() {
    counter.textContent = messageInput.value.length + " / " + maxMessageLength + " caracteres";
}

async function loadModels() {
    if (loadingModels || sending) return;
    loadingModels = true;
    retryModels.hidden = true;
    retryModels.disabled = true;
    modelStatus.textContent = "Consultando el catálogo de OpenRouter…";
    modelSelect.disabled = true;
    modelSelect.replaceChildren(new Option("Cargando modelos…", ""));

    try {
        const data = await requestChat();
        if (!Array.isArray(data.models)) {
            throw new Error("El catálogo de modelos no está disponible.");
        }
        if (Number.isInteger(data.maxMessageLength) && data.maxMessageLength > 0) {
            maxMessageLength = data.maxMessageLength;
            updateCounter();
        }

        const models = data.models.filter(model =>
            typeof model?.id === "string" && model.id.endsWith(":free")
        );
        if (!models.length) {
            throw new Error("Por ahora no hay modelos gratuitos de texto disponibles.");
        }
        modelSelect.replaceChildren(new Option("Selecciona un modelo", ""));
        for (const model of models) {
            modelSelect.add(new Option(model.name || model.id, model.id));
        }
        if (models.some(model => model.id === data.defaultModel)) {
            modelSelect.value = data.defaultModel;
            modelStatus.textContent = "";
        } else {
            modelStatus.textContent = "Elige una variante gratuita para enviar tu consulta.";
        }
    } catch (error) {
        modelSelect.replaceChildren(new Option("Catálogo no disponible", ""));
        modelStatus.textContent = error.message;
        retryModels.hidden = false;
    } finally {
        loadingModels = false;
        retryModels.disabled = false;
        syncControls();
    }
}

function syncControls() {
    const hasModelOptions = modelSelect.options.length > 1;
    modelSelect.disabled = sending || loadingModels || !hasModelOptions;
    sendButton.disabled = sending || loadingModels || (!hasModelOptions && retryModels.hidden);
    messageInput.readOnly = sending;
}

function appendText(container, tag, text, className) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = text;
    container.append(element);
    return element;
}

function appendSources(answer, sources) {
    const items = document.createElement("ul");
    for (const source of Array.isArray(sources) ? sources : []) {
        try {
            const url = new URL(source.url);
            if (url.protocol !== "https:" || url.username || url.password || !source.title) continue;
            const item = document.createElement("li");
            const link = appendText(item, "a", source.title);
            link.href = url.href;
            items.append(item);
        } catch {
            // Ignora una referencia mal formada.
        }
    }
    if (!items.childElementCount) return;
    const section = document.createElement("section");
    section.className = "response-sources";
    appendText(section, "h3", "Fuentes");
    section.append(items);
    answer.append(section);
}

function showReply(question, data) {
    const userMessage = document.createElement("article");
    userMessage.className = "chat-user-message";
    appendText(userMessage, "h3", "Tu consulta");
    appendText(userMessage, "p", question);

    const answer = document.createElement("article");
    answer.className = "assistant-message";
    appendText(answer, "h3", "Respuesta del asistente");
    appendText(answer, "p", data.answer);
    appendText(
        answer,
        "p",
        data.generatedByAi
            ? "Respuesta seleccionada con IA. Puede contener errores."
            : "Respuesta predefinida por el servicio.",
        "helper-text",
    );
    if (typeof data.model === "string" && data.model) {
        appendText(answer, "p", "Modelo consultado: " + data.model, "helper-text");
    }
    appendSources(answer, data.sources);
    messages.append(userMessage, answer);
}

retryModels.addEventListener("click", loadModels);
messageInput.addEventListener("input", updateCounter);

form.addEventListener("submit", async event => {
    event.preventDefault();
    if (sending || loadingModels) return;

    chatError.textContent = "";
    const question = messageInput.value.trim();
    if (!question || question.length > maxMessageLength) {
        chatError.textContent = !question
            ? "Escribe una consulta antes de enviarla."
            : "Escribe una consulta de máximo " + maxMessageLength + " caracteres.";
        messageInput.focus();
        return;
    }

    const selected = modelSelect.value;
    sending = true;
    syncControls();
    chatStatus.textContent = "Consultando al asistente…";
    let data;
    try {
        data = await requestChat({
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(selected ? { message: question, model: selected } : { message: question }),
        });
        if (typeof data.answer !== "string" || !data.answer.trim()) {
            throw new Error("El servidor no devolvió una respuesta. Intenta de nuevo.");
        }
    } catch (error) {
        chatError.textContent = error.message;
    } finally {
        chatStatus.textContent = "";
        sending = false;
        syncControls();
    }

    if (data && !chatError.textContent) {
        showReply(question, data);
        messageInput.value = "";
        updateCounter();
    }
    if (document.activeElement === document.body || document.activeElement === sendButton) {
        messageInput.focus();
    }
});

loadModels();

