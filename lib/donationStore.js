const donations = {};

module.exports = {
  pushDonation(data) {
    const id = data.universeId;
    if (!donations[id]) donations[id] = [];
    donations[id].push({
      id: Date.now().toString(),
      ...data
    });
  },
  getAfter(id, after) {
    const list = donations[id] || [];
    return list.filter(x=> Number(x.id) > Number(after));
  }
};
