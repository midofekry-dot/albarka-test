import request from 'supertest';
import app from '../src/app'; // Adjust the path if necessary

describe('Health Check API', () => {
    it('should return a 200 status and health status', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'OK' });
    });
});

// Additional tests can be added here for other routes and controllers.