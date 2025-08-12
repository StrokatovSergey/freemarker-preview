export default function importJson(file) {
  // file 是绝对路径
  return fetch(`./json/${file}`).then(resp => resp.json())
}
