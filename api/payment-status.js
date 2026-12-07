module.exports = async function handler(req,res){
 if(req.method!=='GET'){res.status(405).end();return;}
 const id=String(req.query.id||'');const pedido=String(req.query.pedido||'');
 if(!/^\d{1,30}$/.test(id)||!/^TMARKET-[A-Z0-9]{1,50}$/.test(pedido)){res.status(400).json({erro:'Consulta inválida.'});return;}
 const token=process.env.MP_ACCESS_TOKEN;if(!token){res.status(503).json({erro:'Consulta indisponível.'});return;}
 try{const r=await fetch(`https://api.mercadopago.com/v1/payments/${id}`,{headers:{Authorization:`Bearer ${token}`}});if(!r.ok){res.status(503).json({erro:'Não foi possível consultar.'});return;}const p=await r.json();if(p.external_reference!==pedido||p.currency_id!=='BRL'){res.status(404).json({erro:'Pagamento não encontrado.'});return;}res.status(200).json({status:p.status,value:p.transaction_amount});}catch{res.status(503).json({erro:'Consulta indisponível.'});}
};
