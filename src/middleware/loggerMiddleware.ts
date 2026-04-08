import {Request, Response, NextFunction} from 'express';

export function loggerMiddleware(req: Request, res: Response, next: NextFunction): void {
    const start = Date.now();
    const {method, originalUrl, query, body} = req;

    console.log('\n| ------------ 📥 Incoming Request ------------');
    console.log('| ➡️  Method :', method);
    console.log('| ➡️  URL    :', originalUrl);
    console.log('| ➡️  Query  :', query);
    console.log('| ➡️  Body   :', JSON.stringify(body));

    const oldSend = res.send.bind(res);

    res.send = function (data: unknown) {
        const duration = Date.now() - start;
        console.log('\n| 📤 Response');
        console.log('| ⬅️  Status :', res.statusCode);
        console.log('| ⬅️  Time   :', duration + 'ms');
        return oldSend(data);
    };

    next();
}