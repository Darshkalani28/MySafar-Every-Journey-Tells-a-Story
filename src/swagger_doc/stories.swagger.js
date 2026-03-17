
// Swagger comments for Create Story

/**
 * @swagger
 * /api/v1/stories/create-stories:
 *   post:
 *     summary: Create a new travel story
 *     tags: [Stories]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - location
 *               - destinationId
 *             properties:
 *               destinationId:
 *                  type: string
 *               title:
 *                 type: string
 *                 example: My Goa Adventure
 *               description:
 *                 type: string
 *                 example: Amazing beaches and sunsets
 *               location:
 *                 type: string
 *                 example: Goa
 *               days:
 *                 type: number
 *                 example: 5
 *               coverImage:
 *                 type: string
 *                 format: binary
 *               photos:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Story created successfully
 */

// Swagger comments for Get Stories

/**
 * @swagger
 * /api/v1/stories/get-stories/{destinationId}:
 *   get:
 *     summary: Get all travel stories
 *     tags: [Stories]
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
 *         description: Stories fetched successfully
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
 *                     $ref: '#/components/schemas/story'
 *                 message:
 *                   type: string
 *                   example: Fetch the Stories Data Successfully
 */

// Swagger Comments for Update Story

/**
 * @swagger
 * /api/v1/stories/update-stories/{storiesId}:
 *   patch:
 *     summary: Update a travel story
 *     tags: [Stories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: storiesId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the story
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: Updated Goa Adventure
 *               description:
 *                 type: string
 *                 example: Updated travel experience
 *               location:
 *                 type: string
 *                 example: Goa
 *               days:
 *                 type: number
 *                 example: 6
 *     responses:
 *       200:
 *         description: Story updated successfully
 */

// Swagger components for Delete Story

/**
 * @swagger
 * /api/v1/stories/delete-stories/{storiesId}:
 *   delete:
 *     summary: Delete a travel story
 *     tags: [Stories]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: storiesId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the story to delete
 *     responses:
 *       200:
 *         description: Story deleted successfully
 */