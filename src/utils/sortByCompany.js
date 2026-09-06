export async function sortByCompany(data) {
  const newData = data.reduce((acc, el) => {
    if (!Object.hasOwn(acc, el.company)) {
      acc[el.company] = [];
    }
    acc[el.company].push({
      id: el.id,
      title: el.title,
      seniority: el.seniority,
      technology: el.technology,
    });
    return acc;
  }, {});
  return newData;
}
