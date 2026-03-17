
// Swagger Comments for Creating a Wishlist

/**
 * @swagger
 * /api/v1/wishlist/create-wishlist:
 *   post:
 *     summary: Create a new wishlist item
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - destinationId
 *             properties:
 *               destinationId:
 *                  type: string
 *               name:
 *                 type: string
 *                 example: Visit Bali
 *               note:
 *                 type: string
 *                 example: Must visit Bali beach resort
 *     responses:
 *       201:
 *         description: Wishlist created successfully
 */

// Swagger Comments for Get Wishlist

/**
 * @swagger
 * /api/v1/wishlist/get-wishlist/{destinationId}:
 *   get:
 *     summary: Get all wishlist items
 *     tags: [Wishlist]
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
 *         description: Wishlist fetched successfully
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
 *                     $ref: '#/components/schemas/wishlist'
 *                 message:
 *                   type: string
 *                   example: Fetch the Wishlist Data Successfully
 */

// Swagger Comments for Updating a Wishlist

/**
 * @swagger
 * /api/v1/wishlist/update-wishlist/{wishlistId}:
 *   put:
 *     summary: Update wishlist item
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: wishlistId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the wishlist item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Visit Switzerland
 *               note:
 *                 type: string
 *                 example: Want to see the Alps mountains
 *     responses:
 *       200:
 *         description: Wishlist updated successfully
 */

// Swagger Comments for Deleting a Wishlist

/**
 * @swagger
 * /api/v1/wishlist/delete-wishlist/{wishlistId}:
 *   delete:
 *     summary: Delete wishlist item
 *     tags: [Wishlist]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: wishlistId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID of the wishlist item
 *     responses:
 *       200:
 *         description: Wishlist deleted successfully
 */