// Stable project IDs are shared by navigation and collection ownership.
window.memoryProjects = [
  { id: 'english-career', name: '英文求职', description: '面试表达、项目经历与猎头沟通', icon: '💼' },
  { id: 'japanese-upper', name: '标准日本语（上）', description: '第1–24课 · 第1–6单元', icon: '🌸', storagePrefix: 'japanese-learning:', language: 'ja' },
  { id: 'japanese-lower', name: '标准日本语（下）', description: '第25–48课 · 第7–12单元', icon: '🌸', storagePrefix: 'japanese-learning:', language: 'ja' }
];
window.memoryCollectionsForProject = (data, id) => ({
  ...data,
  collections: (data.collections || []).filter(group => (group.projectId || 'english-career') === id)
});
window.loadMemoryProject = async function(id) {
  let data;
  try {
    if(location.protocol === 'file:') throw Error('offline');
    const response = await fetch('../../背诵/index.json', {cache:'no-store'});
    if(!response.ok) throw Error('HTTP ' + response.status);
    data = await response.json();
  } catch(error) {
    if(!window.memoryEmbeddedData) throw error;
    data = window.memoryEmbeddedData;
  }
  const supplemental = window.memorySupplementalCollections || [];
  if(supplemental.length) {
    const existing = new Set((data.collections || []).map(group => group.name));
    data = {...data, collections: [...(data.collections || []), ...supplemental.filter(group => !existing.has(group.name))]};
  }
  return id ? window.memoryCollectionsForProject(data,id) : data;
};

