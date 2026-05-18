/**
 * @amlplugins/anthropic-bedrock
 *
 * Thin namespaced re-export of the native @anthropic-ai/bedrock-sdk SDK.
 *
 * Symmetry rule (.claude/rules/definitions/ageni.md): every @amlplugins/google-*
 * package shares this shape — a single root index re-exporting the wrapped
 * vendor SDK with zero domain modeling on top.
 *
 * Anthropic on AWS Bedrock — Claude models invoked through AWS Bedrock Runtime with IAM auth.
 */

import * as _sdk from "@anthropic-ai/bedrock-sdk";
export * from "@anthropic-ai/bedrock-sdk";
export { _sdk as sdk };
export default _sdk;
