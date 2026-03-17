export const replaceMongoIdInArray = (array) => {
  return array.map(({ _id, ...rest }) => ({
    id: _id.toString(),
    ...rest
  }));
};

export const replaceMongoIdInObject = (obj) => {
    const {_id, ...updateObj} = {...obj, id: obj._id.toString()};
    return updateObj;
}