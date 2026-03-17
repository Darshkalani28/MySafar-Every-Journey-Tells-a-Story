
// Swagger comments for Create Destination

/**
 * @swagger
 * /api/v1/destination/create-destination:
 *   post:
 *     summary: Create a new destination
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *              allOf:
 *               - $ref: '#/components/schemas/destination'
 *               - type: object
 *     responses:
 *       201:
 *         description: Destination created successfully
 */



// Swagger comments for Get Destination

/**
 * @swagger
 * /api/v1/destination/get-destination:
 *   get:
 *     summary: Get all destinations
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Destination data fetched successfully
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
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       userId:
 *                          type: string
 *                       title:
 *                         type: string
 *                       coverImage:
 *                         type: string
 *                       summary:
 *                         type: string
 *                       location:
 *                         type: string
 *                       startDate:
 *                         type: string
 *                         format: date
 *                       endDate:
 *                         type: string
 *                         format: date
 *                 message:
 *                   type: string
 *                   example: Fetch the destination Data Successfully
 */

// Swagger comments for Update Destination

/**
 * @swagger
 * /api/v1/destination/update-destination/{destinationId}:
 *   put:
 *     summary: Update destination details
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: destinationId
 *         in: path
 *         required: true
 *         description: Destination ID
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Manali Trip
 *               summary:
 *                 type: string
 *                 example: Mountain vacation
 *               location:
 *                 type: string
 *                 example: himachal pradesh
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Destination updated successfully
 */

// Swagger comments for Delete Destination

/**
 * @swagger
 * /api/v1/destination/delete-destination/{destinationId}:
 *   delete:
 *     summary: Delete a destination
 *     tags: [Destinations]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - name: destinationId
 *         in: path
 *         required: true
 *         description: Destination ID
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Destination deleted successfully
 */