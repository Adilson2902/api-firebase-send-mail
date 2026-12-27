'use strict'
const text = value => typeof value === 'string' && !!value.trim()
const email = value => text(value) && /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(value)

function inspectRow(r, warn, accepted) {
  if (!email(r.to)) warn("destinatario")
  if (!text(r.subject)) warn("assunto")
  if (typeof r.subject==="string" && /[\r\n]/.test(r.subject)) warn("quebra_no_assunto")
  if (!text(r.message)) warn("mensagem")
  return JSON.stringify([String(r.to).toLowerCase(),r.subject,r.message])
}

function aggregate(rows) {
  return {recipients:new Set(rows.map(r=>r.to.toLowerCase())).size, bytes:rows.reduce((n,r)=>n+Buffer.byteLength(r.message),0)}
}

const example = {
  "to": "destino@example.org",
  "subject": "Aviso",
  "message": "Conteúdo de demonstração"
}
module.exports = {inspectRow, aggregate, example}
