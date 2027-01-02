// @ts-check

import {
    InteractionRequiredAuthError,
    PublicClientApplication,
} from "@azure/msal-browser";
// @ts-ignore
import XlsxPopulate from "xlsx-populate/browser/xlsx-populate.js";

const CLIENT_ID = import.meta.env.VITE_MSAL_CLIENT_ID;
const GRAPH_SCOPES = ["Files.ReadWrite"];
const FILE_NAME = "pedido.xlsx";
const FILE_PATH = `/me/drive/root:/${FILE_NAME}`;
const FILE_CONTENT_TYPE =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
const HEADERS = ["Colegio", "Cliente", "Nombre", "Telefono", "Libro", "ISBN", "Cant"];

/** @type {PublicClientApplication | undefined} */
const msalApp = CLIENT_ID
    ? new PublicClientApplication({
        auth: {
            clientId: CLIENT_ID,
            authority: "https://login.microsoftonline.com/consumers",
            redirectUri: window.location.origin,
        },
        cache: {
            cacheLocation: "sessionStorage",
        },
    })
    : undefined;
let msalInitializationError;
const msalInitialization = msalApp?.initialize().catch((error) => {
    msalInitializationError = error;
});

function getMsalApp() {
    if (!msalApp) {
        throw new Error(
            "Falta configurar VITE_MSAL_CLIENT_ID para conectar con OneDrive."
        );
    }

    return msalApp;
}

async function getAccessToken() {
    const app = getMsalApp();
    await msalInitialization;
    if (msalInitializationError) {
        throw msalInitializationError;
    }

    let account = app.getActiveAccount() ?? app.getAllAccounts()[0];
    if (!account) {
        const loginResult = await app.loginPopup({ scopes: GRAPH_SCOPES });
        account = loginResult.account;
        if (!account) {
            throw new Error("No se pudo identificar la cuenta de Microsoft.");
        }
        app.setActiveAccount(account);
    }

    try {
        const tokenResult = await app.acquireTokenSilent({
            account,
            scopes: GRAPH_SCOPES,
        });
        return tokenResult.accessToken;
    } catch (error) {
        if (!(error instanceof InteractionRequiredAuthError)) {
            throw error;
        }

        const tokenResult = await app.acquireTokenPopup({
            account,
            scopes: GRAPH_SCOPES,
        });
        return tokenResult.accessToken;
    }
}

export async function async_autenticarOneDrive() {
    await getAccessToken();
}

async function graphRequest(path, accessToken, options = {}) {
    const response = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
        ...options,
        headers: {
            Authorization: `Bearer ${accessToken}`,
            ...options.headers,
        },
    });

    if (!response.ok) {
        const detail = await response.text();
        throw new Error(
            `OneDrive respondió con el error ${response.status}: ${detail || response.statusText}`
        );
    }

    return response;
}

async function getWorkbook(accessToken) {
    const response = await fetch(
        `https://graph.microsoft.com/v1.0${FILE_PATH}`,
        { headers: { Authorization: `Bearer ${accessToken}` } }
    );

    if (response.status === 404) {
        return {
            workbook: await XlsxPopulate.fromBlankAsync(),
            uploadPath: `${FILE_PATH}:/content`,
            etag: undefined,
            isNew: true,
        };
    }

    if (!response.ok) {
        const detail = await response.text();
        throw new Error(
            `No se pudo abrir ${FILE_NAME} en OneDrive (${response.status}): ${detail || response.statusText}`
        );
    }

    /** @type {{ id: string, eTag: string }} */
    const file = await response.json();
    const content = await graphRequest(
        `/me/drive/items/${encodeURIComponent(file.id)}/content`,
        accessToken
    );

    return {
        workbook: await XlsxPopulate.fromDataAsync(await content.arrayBuffer()),
        uploadPath: `/me/drive/items/${encodeURIComponent(file.id)}/content`,
        etag: file.eTag,
        isNew: false,
    };
}

function prepareSheet(workbook, rows) {
    const sheet = workbook.sheet(0);
    if (!sheet) {
        throw new Error(`${FILE_NAME} no contiene una hoja de cálculo.`);
    }

    const usedRange = sheet.usedRange();
    const lastRow = usedRange ? usedRange.endCell().rowNumber() : 0;
    if (lastRow === 0) {
        sheet.cell("A1").value([HEADERS]);
        sheet.range("A1:G1").style({
            bold: true,
            horizontalAlignment: "center",
            verticalAlignment: "center",
            fill: "FF0000",
            fontColor: "FFFFFF",
        });
        sheet.column("A").width(15);
        sheet.column("B").width(18);
        sheet.column("C").width(22);
        sheet.column("D").width(12);
        sheet.column("E").width(30);
        sheet.column("F").width(15);
        sheet.column("G").width(5);
    } else {
        const existingHeaders = sheet.range("A1:G1").value()[0];
        if (!HEADERS.every((header, index) => existingHeaders[index] === header)) {
            throw new Error(
                `${FILE_NAME} ya existe, pero sus encabezados no coinciden con los del formulario. No se modificó.`
            );
        }
    }

    const firstNewRow = Math.max(lastRow + 1, 2);
    if (rows.length > 0) {
        sheet.cell(`A${firstNewRow}`).value(rows);
        sheet.range(`G${firstNewRow}:G${firstNewRow + rows.length - 1}`).style({
            horizontalAlignment: "center",
            verticalAlignment: "center",
        });
    }
}

/**
 * Añade filas de un pedido a pedido.xlsx en la raíz del OneDrive conectado.
 * @param {Array<Array<string>>} rows
 */
export async function async_agregarFilasAOneDrive(rows) {
    const accessToken = await getAccessToken();
    const { workbook, uploadPath, etag, isNew } = await getWorkbook(accessToken);

    prepareSheet(workbook, rows);
    const blob = await workbook.outputAsync({ type: "blob" });
    if (!(blob instanceof Blob)) {
        throw new Error("No se pudo preparar el archivo Excel para OneDrive.");
    }

    const headers = { "Content-Type": FILE_CONTENT_TYPE };
    if (etag) {
        headers["If-Match"] = etag;
    } else if (isNew) {
        headers["If-None-Match"] = "*";
    }

    await graphRequest(uploadPath, accessToken, {
        method: "PUT",
        headers,
        body: blob,
    });
}
