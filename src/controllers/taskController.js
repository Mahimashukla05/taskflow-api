
let tasks=[];
let id=1;

export const getAll=(req,res)=>res.status(200).json(tasks);

export const getOne=(req,res)=>{
 const task=tasks.find(t=>t.id===+req.params.id);
 if(!task) return res.status(404).json({error:'Task not found'});
 res.json(task);
};

export const create=(req,res)=>{
 const task={id:id++,text:req.body.text,completed:false,createdAt:new Date().toISOString()};
 tasks.push(task);
 res.status(201).json(task);
};

export const update=(req,res)=>{
 const task=tasks.find(t=>t.id===+req.params.id);
 if(!task) return res.status(404).json({error:'Task not found'});
 task.text=req.body.text ?? task.text;
 task.completed=req.body.completed ?? task.completed;
 res.json(task);
};

export const remove=(req,res)=>{
 const index=tasks.findIndex(t=>t.id===+req.params.id);
 if(index===-1) return res.status(404).json({error:'Task not found'});
 tasks.splice(index,1);
 res.status(204).end();
};
