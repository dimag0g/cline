import { Empty } from "@shared/proto/cline/common"
import { Controller } from ".."

export async function revertCustomPlanModePrompt(controller: Controller, _request: Empty): Promise<Empty> {
	controller.stateManager.setGlobalState("customPlanSystemPromptTemplate", undefined)
	await controller.postStateToWebview()

	return Empty.create({})
}
