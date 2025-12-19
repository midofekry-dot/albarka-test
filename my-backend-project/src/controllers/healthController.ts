class HealthController {
    checkHealth(req, res) {
        res.status(200).json({ status: 'healthy' });
    }
}

export default HealthController;