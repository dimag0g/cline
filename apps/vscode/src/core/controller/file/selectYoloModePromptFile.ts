import { DEFAULT_CLINE_SYSTEM_PROMPTS } from "@cline/shared"
import { existsSync, writeFileSync } from "node:fs"
import { HostProvider } from "@/hosts/host-provider"
import { Empty, String } from "@shared/proto/cline/common"
import { Controller } from ".."

export async function selectYoloModePromptFile(controller: Controller, _request: Empty): Promise<String> {
	const result = await HostProvider.window.showSaveDialog({
		options: {
			defaultPath: "system-prompt-yolo.md",
			filters: { "Markdown Files": { extensions: ["md"] } },
		},
	})

	if (!result.selectedPath) {
		return String.create({ value: "" })
	}

	const filePath = result.selectedPath
	if (!existsSync(filePath)) {
		writeFileSync(filePath, DEFAULT_CLINE_SYSTEM_PROMPTS.YOLO, "utf8")
	}

	controller.stateManager.setGlobalState("customYoloSystemPromptTemplate", filePath)
	await controller.postStateToWebview()

	return String.create({ value: filePath })
}
