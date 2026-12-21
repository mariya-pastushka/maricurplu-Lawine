export function scatter(title, x, y, xticks, yticks, points, options = {}) {
  return {type: "scatter", title, x, y, xticks, yticks, points, ...options};
}

export function table(title, headers, rows) {
  return {type: "table", title, headers, rows};
}

export function bars(title, groups) {
  return {type: "bars", title, groups};
}
