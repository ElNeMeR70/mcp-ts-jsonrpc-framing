export function mcpSuccess(id, contentText) {
  return { jsonrpc: '2.0', id, result: { content: [{ type: 'text', text: String(contentText) }] } };
}
