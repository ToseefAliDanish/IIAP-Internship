let records = [];
let nextId = 1;

export function createRecord(title, description) {
  const record = {
    id: nextId++,
    title,
    description,
    status: "Open"
  };

  records.push(record);

  return record;
}

export function getRecords() {
  return records;
}

export function resetDatabase() {
  records = [];
  nextId = 1;
}