
const dataMethods = ['body', 'params', 'query', 'headers', 'file', 'files']

export const validation = (schema, r_url) => {
    return (req, res, next) => {
        
        const validationResult = []

        for (const key of dataMethods) {
            if(schema[key]){
                const result = schema[key].validate(req[key], {abortEarly: false})
                if (result?.error?.details) {
                    for (const obj of result.error.details) {
                        validationResult.push(obj.path[0]);
                    }
                }
            }
        }
        
    
        if(validationResult.length){
            req.flash('validationErrors', validationResult)
            req.flash('oldData', {...req.body, ...req.query, ...req.params})
            return res.redirect(req?.query?.taskID? `${r_url}?taskID=${req.query.taskID}` : r_url)
        }
        next()
    }
}