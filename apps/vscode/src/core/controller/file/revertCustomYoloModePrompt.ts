import { Empty } from "@shared/proto/cline/common"
import { Controller } from ".."

export async function revertCustomYoloModePrompt(controller: Controller, _request: Empty): Promise<Empty> {
	controller.stateManager.setGlobalState("customYoloSystemPromptTemplate", undefined)
	await controller.postStateToWebview()

	return Empty.create({})
}
