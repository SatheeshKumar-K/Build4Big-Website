import{e as D,f as X}from"./chunk-LIKTDLLI.js";import{l as v}from"./chunk-SAAI64XE.js";var w=class C{exportCsv(r,e){if(!e||e.length===0)return;let c=Object.keys(e[0]),i=g=>`"${(g==null?"":String(g)).replace(/"/g,'""')}"`,R=[c.join(","),...e.map(g=>c.map(l=>i(g[l])).join(","))].join(`
`),b=new Blob([R],{type:"text/csv;charset=utf-8;"});this.triggerDownload(b,r.endsWith(".csv")?r:`${r}.csv`)}exportPdf(r,e,c){let i=c&&c.length>0?c:[{Notice:"No records available for the current filter."}],R=Object.keys(i[0]),b=842,g=595,l=32,o=b-l*2,B=o/R.length,F=Math.max(8,Math.floor(B/5.2)),S=(n,y=F)=>{let s=(n==null?"-":String(n)).replace(/₹/g,"INR ").replace(/[^\x20-\x7E]/g," ").replace(/\s+/g," ").trim();return(s.length>y?s.slice(0,y-2)+"..":s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},t=24,P=Math.max(1,Math.ceil(i.length/t)),p=[];for(let n=0;n<P;n++){let y=i.slice(n*t,(n+1)*t),s=[];s.push("0.06 0.09 0.16 rg"),s.push(`0 ${g-54} ${b} 54 re f`),s.push("1 1 1 rg"),s.push(`BT /F2 14 Tf ${l} ${g-32} Td (${S(e,90)}) Tj ET`),s.push(`BT /F1 8.5 Tf ${b-230} ${g-32} Td (Generated: ${S(X(new Date().toISOString()),40)} | Page ${n+1}/${P}) Tj ET`);let I=g-82;s.push("0.93 0.95 0.98 rg"),s.push(`${l} ${I-6} ${o} 20 re f`),s.push("0.12 0.16 0.25 rg"),R.forEach((W,N)=>{let j=l+N*B+4;s.push(`BT /F2 8 Tf ${j.toFixed(1)} ${I} Td (${S(W.replace(/_/g," ").toUpperCase(),F)}) Tj ET`)}),y.forEach((W,N)=>{let j=I-22-N*19;N%2===1&&(s.push("0.98 0.98 0.99 rg"),s.push(`${l} ${j-5} ${o} 18 re f`)),s.push("0.88 0.90 0.94 RG 0.4 w"),s.push(`${l} ${j-5} m ${l+o} ${j-5} l S`),s.push("0.09 0.11 0.18 rg"),R.forEach((H,L)=>{let O=l+L*B+4;s.push(`BT /F1 7.8 Tf ${O.toFixed(1)} ${j} Td (${S(W[H],F)}) Tj ET`)})}),p.push(s.join(`
`))}let d=[],u=n=>(d.push(n),d.length),E=u(""),m=u(""),T=u("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"),x=u("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"),_=[];for(let n of p){let y=u(`<< /Length ${n.length} >>
stream
${n}
endstream`),s=u(`<< /Type /Page /Parent ${m} 0 R /MediaBox [0 0 ${b} ${g}] /Resources << /Font << /F1 ${T} 0 R /F2 ${x} 0 R >> >> /Contents ${y} 0 R >>`);_.push(s)}d[E-1]=`<< /Type /Catalog /Pages ${m} 0 R >>`,d[m-1]=`<< /Type /Pages /Kids [${_.map(n=>`${n} 0 R`).join(" ")}] /Count ${_.length} >>`;let f=`%PDF-1.4
`,a=[0];d.forEach((n,y)=>{a.push(f.length),f+=`${y+1} 0 obj
${n}
endobj
`});let h=f.length;f+=`xref
0 ${d.length+1}
0000000000 65535 f 
`;for(let n=1;n<=d.length;n++)f+=`${String(a[n]).padStart(10,"0")} 00000 n 
`;f+=`trailer
<< /Size ${d.length+1} /Root ${E} 0 R >>
startxref
${h}
%%EOF`;let $=new Blob([f],{type:"application/pdf"});this.triggerDownload($,r.endsWith(".pdf")?r:`${r}.pdf`)}exportReceiptPdf(r,e,c,i){let o=(a,h=78)=>{let $=(a==null||a===""?"-":String(a)).replace(/₹/g,"INR ").replace(/[^\x20-\x7E]/g," ").replace(/\s+/g," ").trim();return($.length>h?$.slice(0,h-2)+"..":$).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)")},B=e.student_name||c?.full_name||e.student_id,F=(i?.schoolName||"School Management System").trim(),S=(i?.schoolAddress||"Official Fee Receipt").trim(),t=[];t.push("0.06 0.09 0.16 rg"),t.push("0 746 595 96 re f"),t.push("1 1 1 rg"),t.push(`BT /F2 16 Tf 42 800 Td (${o(F.toUpperCase(),38)}) Tj ET`),t.push(`BT /F1 9 Tf 42 780 Td (${o(S+" | Official Fee Receipt",68)}) Tj ET`),t.push(`BT /F2 11 Tf 410 798 Td (${o(e.receipt_number,24)}) Tj ET`),t.push("BT /F1 8.5 Tf 410 780 Td (STATUS: COMPLETED) Tj ET");let P=[["Receipt Number",String(e.receipt_number||"-")],["Payment ID",String(e.id||"-")],["Payment Date & Time",`${D(e.payment_date)} ${e.payment_time||""}`.trim()],["Student Name",String(B)],["Class & Section",`Class ${e.class_name||c?.class_name||"-"}-${e.section||c?.section||"-"}`],["Paid By (Payer)",`${e.paid_by_name||"Parent"}${e.paid_by_contact?" ("+e.paid_by_contact+")":""}`],["Fee Category / Type",String(e.fee_type||"-")],["Payment Mode",String(e.payment_mode||"-")],["Transaction / Ref ID",String(e.transaction_id||"-")],["Collected By",String(e.collected_by_name||"-")]],p=708;for(let a=0;a<P.length;a++){let[h,$]=P[a];a%2===0&&(t.push("0.97 0.98 0.99 rg"),t.push(`42 ${p-7} 511 24 re f`)),t.push("0.40 0.45 0.55 rg"),t.push(`BT /F2 9 Tf 52 ${p} Td (${o(h,30)}) Tj ET`),t.push("0.07 0.09 0.16 rg"),t.push(`BT /F1 9.5 Tf 232 ${p} Td (${o($,52)}) Tj ET`),p-=26}p-=14,t.push("0.93 0.95 0.99 rg"),t.push(`42 ${p-98} 511 112 re f`),t.push("0.78 0.82 0.92 RG 0.8 w"),t.push(`42 ${p-98} 511 112 re S`);let d=[["Total Assigned Annual Fee",`INR ${Number(e.total_fee||0).toLocaleString("en-IN")}`,!1],["Previously Paid Amount",`INR ${Number(e.previously_paid_amount||0).toLocaleString("en-IN")}`,!1],["Amount Paid Now",`INR ${Number(e.current_payment_amount||0).toLocaleString("en-IN")}`,!0],["Remaining Balance",`INR ${Number(e.remaining_balance||0).toLocaleString("en-IN")}`,!1]],u=p-10;for(let[a,h,$]of d)t.push($?"0.02 0.47 0.34 rg":"0.09 0.12 0.20 rg"),t.push(`BT /F${$?2:1} ${$?10.5:9.5} Tf 56 ${u} Td (${o(a,38)}) Tj ET`),t.push(`BT /F2 ${$?10.5:9.5} Tf 418 ${u} Td (${o(h,24)}) Tj ET`),u-=24;e.remarks&&(t.push("0.35 0.40 0.50 rg"),t.push(`BT /F1 8.5 Tf 42 ${p-122} Td (Remarks: ${o(e.remarks,85)}) Tj ET`)),t.push("0.45 0.50 0.60 rg"),t.push(`BT /F1 8 Tf 42 54 Td (${o("This is a system-generated official fee receipt from "+F+".",95)}) Tj ET`);let E=t.join(`
`),m=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [5 0 R] /Count 1 >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>","<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents 6 0 R >>",`<< /Length ${E.length} >>
stream
${E}
endstream`],T=`%PDF-1.4
`,x=[0];m.forEach((a,h)=>{x.push(T.length),T+=`${h+1} 0 obj
${a}
endobj
`});let _=T.length;T+=`xref
0 ${m.length+1}
0000000000 65535 f 
`;for(let a=1;a<=m.length;a++)T+=`${String(x[a]).padStart(10,"0")} 00000 n 
`;T+=`trailer
<< /Size ${m.length+1} /Root 1 0 R >>
startxref
${_}
%%EOF`;let f=new Blob([T],{type:"application/pdf"});this.triggerDownload(f,r.endsWith(".pdf")?r:`${r}.pdf`)}triggerDownload(r,e){let c=URL.createObjectURL(r),i=document.createElement("a");i.href=c,i.download=e,i.click(),URL.revokeObjectURL(c)}static \u0275fac=function(e){return new(e||C)};static \u0275prov=v({token:C,factory:C.\u0275fac,providedIn:"root"})};export{w as a};
