import { DEFAULT_CLINE_SYSTEM_PROMPTS } from "@cline/shared"
import { HostProvider } from "@/hosts/host-provider"
import { Empty, String } from "@shared/proto/cline/common"
import { Controller } from ".."
import { existsSync, writeFileSync } from "node:fs"

/**
 * Opens a file dialog to select or create a custom system prompt file.
 * If the selected file doesn't exist, it is created with the default prompt content.
 * The selected file path is saved to global state as "customActSystemPromptTemplate".
 * @param controller The controller instance
 * @param request Empty request
 * @returns String containing the absolute path of the selected/created file
 */
export async function selectActModePromptFile(controller: Controller, _request: Empty): Promise<String> {
	const result = await HostProvider.window.showSaveDialog({
		options: {
			defaultPath: "system-prompt-act.md",
			filters: { "Markdown Files": { extensions: ["md"] } },
		},
	})

	if (!result.selectedPath) {
		// User cancelled the dialog
		return String.create({ value: "" })
	}

	const filePath = result.selectedPath

	// Check if file exists; if not, create it with the default prompt content
	if (!existsSync(filePath)) {
		// File doesn't exist — create it with the default system prompt
		writeFileSync(filePath, DEFAULT_CLINE_SYSTEM_PROMPTS.ACT, "utf8")
	}

	// Save the file path to global state
	controller.stateManager.setGlobalState("customActSystemPromptTemplate", filePath)
	await controller.postStateToWebview()

	return String.create({ value: filePath })
}
