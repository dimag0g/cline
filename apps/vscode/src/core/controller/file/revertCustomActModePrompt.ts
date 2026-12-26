import { Empty } from "@shared/proto/cline/common"
import { Controller } from ".."

/**
 * Reverts the custom system prompt by clearing the file path from global state.
 * This causes the system to use the default system prompt instead of a custom one.
 * @param controller The controller instance
 * @param request Empty request
 * @returns Empty response
 */
export async function revertCustomActModePrompt(controller: Controller, _request: Empty): Promise<Empty> {
	// Clear the custom system prompt template from global state
	controller.stateManager.setGlobalState("customActSystemPromptTemplate", undefined)
	await controller.postStateToWebview()

	return Empty.create({})
}
