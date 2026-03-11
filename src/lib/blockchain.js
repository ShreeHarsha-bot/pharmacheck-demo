const CHAIN_KEY = 'pharmacheck_chain';
const NFC_KEY = 'pharmacheck_nfc_counter';
const MED_KEY = 'pharmacheck_medicines';

function simHash(index, timestamp, action, role, nfcId, previousHash) {
  const str = `${index}${timestamp}${action}${role}${nfcId}${previousHash}`;
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(16).padStart(8, '0');
}

function getChain() {
  return JSON.parse(localStorage.getItem(CHAIN_KEY) || '[]');
}

function saveChain(chain) {
  localStorage.setItem(CHAIN_KEY, JSON.stringify(chain));
}

function getMedicines() {
  return JSON.parse(localStorage.getItem(MED_KEY) || '[]');
}

function saveMedicines(meds) {
  localStorage.setItem(MED_KEY, JSON.stringify(meds));
}

function nextNfcId() {
  const counter = parseInt(localStorage.getItem(NFC_KEY) || '0') + 1;
  localStorage.setItem(NFC_KEY, String(counter));
  return `NFC-${String(counter).padStart(4, '0')}`;
}

export function addBlock(action, role, actor, nfcId, data) {
  const chain = getChain();
  const index = chain.length;
  const timestamp = new Date().toISOString();
  const previousHash = index > 0 ? chain[index - 1].hash : '0000000000';
  const hash = simHash(index, timestamp, action, role, nfcId, previousHash);
  const block = { index, timestamp, action, role, actor, nfcId, previousHash, hash, data };
  chain.push(block);
  saveChain(chain);
  return block;
}

export function createMedicine(name, batch, manufacturer) {
  const nfcId = nextNfcId();
  const meds = getMedicines();
  meds.push({ nfcId, name, batch, manufacturer, createdAt: new Date().toISOString(), recalled: false });
  saveMedicines(meds);
  addBlock('Manufactured', 'Manufacturer', manufacturer, nfcId, { name, batch });
  return nfcId;
}

export function createMedicineBatch(name, batch, manufacturer, units) {
  const ids = [];
  for (let i = 0; i < units; i++) {
    ids.push(createMedicine(name, batch, manufacturer));
  }
  return ids;
}

export function getBlocksByNfcId(nfcId) {
  return getChain().filter(b => b.nfcId === nfcId);
}

export function getAllBlocks() {
  return getChain();
}

export function getMedicine(nfcId) {
  return getMedicines().find(m => m.nfcId === nfcId) || null;
}

export function getAllMedicines() {
  return getMedicines();
}

export function recallMedicine(nfcId) {
  const meds = getMedicines();
  const med = meds.find(m => m.nfcId === nfcId);
  if (med) {
    med.recalled = true;
    saveMedicines(meds);
    addBlock('RECALLED', 'System', 'System', nfcId);
  }
  return med;
}

export function recallBatch(batch) {
  const meds = getMedicines().filter(m => m.batch === batch);
  meds.forEach(m => recallMedicine(m.nfcId));
  return meds.length;
}

export function getLastAction(nfcId) {
  const blocks = getBlocksByNfcId(nfcId);
  return blocks.length > 0 ? blocks[blocks.length - 1].action : null;
}

export function isRecalled(nfcId) {
  const med = getMedicine(nfcId);
  return med ? med.recalled : false;
}
