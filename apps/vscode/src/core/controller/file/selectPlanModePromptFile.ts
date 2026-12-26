import { existsSync, writeFileSync } from "node:fs"
import { DEFAULT_CLINE_PLAN_MODE_SYSTEM_PROMPT } from "@cline/shared"
import { Empty, String } from "@shared/proto/cline/common"
import { HostProvider } from "@/hosts/host-provider"
import { Controller } from ".."

export async function selectPlanModePromptFile(controller: Controller, _request: Empty): Promise<String> {
	const result = await HostProvider.window.showSaveDialog({
		options: {
			defaultPath: "system-prompt-plan.md",
			filters: { "Markdown Files": { extensions: ["md"] } },
		},
	})

	if (!result.selectedPath) {
		return String.create({ value: "" })
	}

	const filePath = result.selectedPath
	if (!existsSync(filePath)) {
		writeFileSync(filePath, DEFAULT_CLINE_PLAN_MODE_SYSTEM_PROMPT, "utf8")
	}

	controller.stateManager.setGlobalState("customPlanSystemPromptTemplate", filePath)
	await controller.postStateToWebview()

	return String.create({ value: filePath })
}
