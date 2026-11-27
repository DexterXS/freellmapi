export interface WorkflowNode { id: string; dependsOn: string[]; role: string }
export function workflowLayers(nodes: WorkflowNode[]): WorkflowNode[][] {
  if (!Array.isArray(nodes) || nodes.length < 1 || nodes.length > 20) throw new Error('Workflow must contain 1–20 nodes');
  const ids = new Set<string>();
  for (const n of nodes) {
    if (!n || typeof n.id !== 'string' || !n.id || ids.has(n.id) || typeof n.role !== 'string' || !Array.isArray(n.dependsOn)) throw new Error('Invalid workflow node');
    ids.add(n.id);
  }
  for (const n of nodes) if (n.dependsOn.some(d => !ids.has(d) || d === n.id)) throw new Error('Invalid dependency');
  const done = new Set<string>();
  const layers: WorkflowNode[][] = [];
  while (done.size < nodes.length) {
    const layer = nodes.filter(n => !done.has(n.id) && n.dependsOn.every(d => done.has(d)));
    if (!layer.length) throw new Error('Workflow contains a cycle');
    layers.push(layer);
    layer.forEach(n => done.add(n.id));
  }
  return layers;
}
