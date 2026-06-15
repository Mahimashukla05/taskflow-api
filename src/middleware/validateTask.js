
import { z } from 'zod';
const schema=z.object({
 text:z.string().min(3).max(255),
 completed:z.boolean().optional()
});
export const validateTask=(req,res,next)=>{
 const result=schema.safeParse(req.body);
 if(!result.success) return res.status(400).json(result.error);
 next();
};
