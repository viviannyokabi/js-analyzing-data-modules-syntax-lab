function combineUsers(...args) {
  const combinedObject = {
    users: []
  };

  for (const userArray of args) {
    combinedObject.users.push(...userArray);
  }

  const today = new Date();
  combinedObject.merge_date = `${today.getMonth() + 1}/${today.getDate()}/${today.getFullYear()}`;

  return combinedObject;
}

module.exports = {
  ...(typeof combineUsers !== 'undefined' && { combineUsers })
};