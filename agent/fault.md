GET /workflows 200 in 4.2s (next.js: 6ms, application-code: 4.2s)
[browser] Uncaught Error: Switched to client rendering because the server rendering errored:

UNAUTHORIZED
GET /api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D 401 in 68ms (next.js: 5ms, application-code: 63ms)
GET /api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D 200 in 6.1s (next.js: 5ms, application-code: 6.1s)
POST /api/auth/sign-out 200 in 6.3s (next.js: 12ms, application-code: 6.3s)
GET /auth/sign-in 200 in 41ms (next.js: 4ms, application-code: 38ms)
[browser] Detected `scroll-behavior: smooth` on the `<html>` element. To disable smooth scrolling during route transitions, add `data-scroll-behavior="smooth"` to your <html> element. Learn more: https://nextjs.org/docs/messages/missing-data-scroll-behavior
POST /api/auth/sign-in/email 200 in 4.1s (next.js: 9ms, application-code: 4.1s)
GET /workflows 200 in 314ms (next.js: 3ms, application-code: 311ms)
[browser] Image with src "http://localhost:3000/logo.svg" has either width or height modified, but not the other. If you use CSS to change the size of your image, also include the styles 'width: "auto"' or 'height: "auto"' to maintain the aspect ratio.
GET /api/auth/customer/state 200 in 2.0s (next.js: 16ms, application-code: 1996ms)
GET /api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D 401 in 36ms (next.js: 17ms, application-code: 19ms)
⨯ Error [TRPCClientError]: UNAUTHORIZED
at ignore-listed frames {
cause: undefined,
shape: {
message: 'UNAUTHORIZED',
code: -32001,
data: {
code: 'UNAUTHORIZED',
httpStatus: 401,
stack: 'TRPCError: UNAUTHORIZED\n' +
' at D:\\project\\auto\\.next\\dev\\server\\chunks\\[root-of-the-server]**0wz6qqbxjj*pj.*.js:808:15\n' +
' at callRecursive (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:1580:22)\n' +
' at procedure (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:1604:30)\n' +
' at D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:4104:37\n' +
' at Array.map (<anonymous>)\n' +
' at resolveResponse (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:4078:37)\n' +
' at async fetchRequestHandler (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:42:12)\n' +
' at async AppRouteRouteModule.renderToResponse (D:\\project\\auto\\node*modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:25953)\n' +
' at async AppRouteRouteModule.executeRequest (D:\\project\\auto\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:30505)\n' +
' at async responseGenerator (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_next_dist_1npxiaeqhb0rd.*.js:2324:50)\n' +
' at async AppRouteRouteModule.handleResponse (D:\\project\\auto\\node*modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:262339)\n' +
' at async handleResponse (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_next_dist_1npxiaeqhb0rd.*.js:2396:32)\n' +
' at async handleRequest (D:\\project\\auto\\.next\\dev\\server\\chunks\\node*modules_next_dist_1npxiaeqhb0rd.*.js:2535:5)\n' +
' at async DevServer.renderToResponseWithComponentsImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1773:9)\n' +
' at async DevServer.renderPageComponent (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1832:24)\n' +
' at async DevServer.renderToResponseImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1875:36)\n' +
' at async DevServer.pipeImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1289:25)\n' +
' at async NextNodeServer.handleCatchallRenderRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\next-server.js:340:17)\n' +
' at async DevServer.handleRequestImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1011:17)\n' +
' at async D:\\project\\auto\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n' +
' at async Span.traceAsyncFn (D:\\project\\auto\\node_modules\\next\\dist\\trace\\trace.js:168:20)\n' +
' at async DevServer.handleRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n' +
' at async invokeRender (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:363:21)\n' +
' at async handleRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:567:24)\n' +
' at async requestHandlerImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:636:13)\n' +
' at async Server.requestListener (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\start-server.js:210:13)',
path: 'workflow.getMany'
}
},
data: {
code: 'UNAUTHORIZED',
httpStatus: 401,
stack: 'TRPCError: UNAUTHORIZED\n' +
' at D:\\project\\auto\\.next\\dev\\server\\chunks\\[root-of-the-server]**0wz6qqbxjj*pj.*.js:808:15\n' +
' at callRecursive (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:1580:22)\n' +
' at procedure (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:1604:30)\n' +
' at D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:4104:37\n' +
' at Array.map (<anonymous>)\n' +
' at resolveResponse (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:4078:37)\n' +
' at async fetchRequestHandler (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_@trpc_server_dist_0g4mqa_6ki5uh._.js:42:12)\n' +
' at async AppRouteRouteModule.renderToResponse (D:\\project\\auto\\node*modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:25953)\n' +
' at async AppRouteRouteModule.executeRequest (D:\\project\\auto\\node_modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:5:30505)\n' +
' at async responseGenerator (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_next_dist_1npxiaeqhb0rd.*.js:2324:50)\n' +
' at async AppRouteRouteModule.handleResponse (D:\\project\\auto\\node*modules\\next\\dist\\compiled\\next-server\\app-route-turbo.runtime.dev.js:1:262339)\n' +
' at async handleResponse (D:\\project\\auto\\.next\\dev\\server\\chunks\\node_modules_next_dist_1npxiaeqhb0rd.*.js:2396:32)\n' +
' at async handleRequest (D:\\project\\auto\\.next\\dev\\server\\chunks\\node*modules_next_dist_1npxiaeqhb0rd.*.js:2535:5)\n' +
' at async DevServer.renderToResponseWithComponentsImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1773:9)\n' +
' at async DevServer.renderPageComponent (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1832:24)\n' +
' at async DevServer.renderToResponseImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1875:36)\n' +
' at async DevServer.pipeImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1289:25)\n' +
' at async NextNodeServer.handleCatchallRenderRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\next-server.js:340:17)\n' +
' at async DevServer.handleRequestImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\base-server.js:1011:17)\n' +
' at async D:\\project\\auto\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:387:20\n' +
' at async Span.traceAsyncFn (D:\\project\\auto\\node_modules\\next\\dist\\trace\\trace.js:168:20)\n' +
' at async DevServer.handleRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\dev\\next-dev-server.js:383:24)\n' +
' at async invokeRender (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:363:21)\n' +
' at async handleRequest (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:567:24)\n' +
' at async requestHandlerImpl (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\router-server.js:636:13)\n' +
' at async Server.requestListener (D:\\project\\auto\\node_modules\\next\\dist\\server\\lib\\start-server.js:210:13)',
path: 'workflow.getMany'
},
meta: {
response: Response {
status: 401,
statusText: 'Unauthorized',
headers: Headers {
vary: 'rsc, next-router-state-tree, next-router-prefetch, next-router-segment-prefetch, trpc-accept, accept, Accept-Encoding',
'content-type': 'application/json',
'content-encoding': 'gzip',
date: 'Wed, 02 Dec 2026 13:17:37 GMT',
connection: 'keep-alive',
'keep-alive': 'timeout=5',
'transfer-encoding': 'chunked'
},
body: ReadableStream { locked: true, state: 'closed', supportsBYOB: true },
bodyUsed: true,
ok: false,
redirected: false,
type: 'basic',
url: 'http://localhost:3000/api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D'
},
responseJSON: [ [Object] ]
},
digest: '1978451063'
}
GET /workflows 200 in 6.6s (next.js: 2ms, application-code: 6.6s)
[browser] Uncaught Error: Switched to client rendering because the server rendering errored:

UNAUTHORIZED
GET /api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D 401 in 95ms (next.js: 6ms, application-code: 89ms)
GET /api/trpc/workflow.getMany?batch=1&input=%7B%220%22%3A%7B%22json%22%3A%7B%22page%22%3A1%2C%22pageSize%22%3A5%2C%22search%22%3A%22%22%7D%7D%7D 200 in 5.0s (next.js: 4ms, application-code: 5.0s)
Terminate batch job (Y/N)?
