export const FormatData = (users) => {
  const layout = [];
  let i = 0;

  while (i < users.length) {
    if (i % 3 === 0 || i === users.length - 1) {
      layout.push({ type: 'full', data: [users[i]] });
      i++;
    } else {
      layout.push({ type: 'row', data: users.slice(i, i + 2) });
      i += 2;
    }
  }

  return layout;
};
