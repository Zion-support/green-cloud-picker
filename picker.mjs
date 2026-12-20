const regions = [
  ['eu-north-1',25],['ca-central-1',30],['eu-west-3',60],['eu-west-1',290],
  ['eu-central-1',380],['us-west-2',330],['us-east-1',390],['eu-west-2',230],
  ['ap-northeast-1',480],['ap-south-1',670],['ap-southeast-2',560],
];
export function compare(power, hours, pue) {
  const gridEnergy = (+power || 0) * (+hours || 0) * (+pue || 0);
  const rows = regions.map(([id, factor],index) => ({
    id, factor, index,
    kg: (gridEnergy * factor / 1000).toFixed(0),
  })).sort((a,b) => a.factor - b.factor);
  return {rows, difference: (gridEnergy * (rows.at(-1).factor - rows[0].factor) / 1000).toFixed(0)};
}
if (typeof document !== 'undefined') {
  const get = id => document.getElementById(id);
  const copy = JSON.parse(get('picker-copy').textContent);
  get('compare').addEventListener('click', () => {
    const {rows,difference} = compare(get('kw').value,get('h').value,get('pue').value);
    const newRows = rows.map(({id, factor, index, kg}) => {
      const row = document.createElement('tr');
      const name = document.createElement('th');
      name.scope = 'row';
      name.textContent = copy.countries[index] + ' / ' + id;
      const grid = document.createElement('td');
      grid.textContent = factor;
      grid.className = factor < 100 ? 'lo' : factor > 450 ? 'hi' : '';
      const result = document.createElement('td');
      result.textContent = kg + ' kg';
      row.append(name,grid,result);
      return row;
    });
    get('region-rows').replaceChildren(...newRows);
    get('table-result').hidden = false;
    const important = document.createElement('strong');
    important.textContent = difference + ' ' + copy.unit;
    get('summary').replaceChildren(copy.difference + ' ',important,'.');
  });
}
