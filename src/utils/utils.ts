export const handleException = (fn) => async (req, res) => {
    try {
        await fn(req, res);
    } catch (error) {
        console.log(error);
        res.send('Oops. An unexpected error has occurred');
    }
}