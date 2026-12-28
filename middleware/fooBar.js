// Placeholders for your own logic. They check nothing: every request passes.

export function foo(req, res, next) {
    // Stub user so that the /current routes have something to work with
    req.user = { id: "000000000000000000000000", role: "ADMIN" };
    next();
}

export function bar(req, res, next) {
    next();
}
