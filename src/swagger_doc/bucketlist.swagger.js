
// Swagger Comments for Create Bucketlist

/**
 * @swagger
 * /api/v1/bucketlist/create-bucketlist:
 *   post:
 *     summary: Create a new bucketlist item
 *     tags: [Bucketlist]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - itemName
 *               - qty
 *               - destinationId
 *             properties:
 *               destinationId:
 *                  type: string
 *               itemName:
 *                 type: string
 *                 example: Backpack
 *               qty:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: Bucketlist created successfully
 */

// Swagger Comments for Get Bucketlist

/**
 * @swagger
 * /api/v1/bucketlist/get-bucketlist/{destinationId}:
 *   get:
 *     summary: Get all bucketlist items
 *     tags: [Bucketlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: destinationId
 *         required: true
 *         schema:
 *           type: string
 *         description: Destination ID
 *     responses:
 *       200:
 *         description: Bucketlist fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/bucketlist'
 *                 message:
 *                   type: string
 *                   example: Fetch the Bucketlist Data Successfully
 */

// Swagger Comments for Update Bucketlist

/**
 * @swagger
 * /api/v1/bucketlist/update-bucketlist/{bucketlistId}:
 *   put:
 *     summary: Update bucketlist item
 *     tags: [Bucketlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bucketlistId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the bucketlist item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               itemName:
 *                 type: string
 *                 example: Camera
 *               qty:
 *                 type: number
 *                 example: 2
 *     responses:
 *       200:
 *         description: Bucketlist updated successfully
 */

// Swagger Comments for Delete Bucketlist

/**
 * @swagger
 * /api/v1/bucketlist/delete-bucketlist/{bucketlistId}:
 *   delete:
 *     summary: Delete bucketlist item
 *     tags: [Bucketlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bucketlistId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the bucketlist item
 *     responses:
 *       200:
 *         description: Bucketlist deleted successfully
 */