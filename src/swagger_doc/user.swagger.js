// 💻 Register User:- 

/**
 * @swagger
 * /api/v1/user/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *              allOf:
 *               - $ref: '#/components/schemas/registerUser'
 *               - type: object
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: User already exists or invalid input
 *       500:
 *         description: Server error
 */


// 🖥️ Login User:-

/**
 * @swagger
 * /api/v1/user/login:
 *   post:
 *     summary: Login user with email and password
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *              $ref: '#/components/schemas/loginUser'
 *     responses:
 *       200:
 *         description: User logged in successfully
 *       401:
 *         description: Invalid credentials
 */


// ❌ LogOut User:-

/**
 * @swagger
 * /api/v1/user/logOut:
 *   post:
 *     summary: Logout current user
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: User logged out successfully
 */


// 🚀 Change Password:-

/**
 * @swagger
 * /api/v1/user/change-password:
 *   post:
 *     summary: Change current user password
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - oldPassword
 *               - newPassword
 *             properties:
 *               oldPassword:
 *                 type: string
 *                 example: Old@123
 *               newPassword:
 *                 type: string
 *                 example: New@123
 *     responses:
 *       200:
 *         description: Password changed successfully
 *       400:
 *         description: Invalid old password
 */


// ✨ Refresh Token:-

/**
 * @swagger
 * /api/v1/user/refresh-token:
 *   post:
 *     summary: Refresh access token using refresh token
 *     tags: [Users]
 *     requestBody:
 *          content:
 *              application/json:
 *                  schema:
 *                      properties:
 *                          refreshtoken:
 *                              type: string
 *     responses:
 *       200:
 *         description: Access token refreshed successfully
 *       401:
 *         description: Unauthorized or invalid refresh token
 */


// 🧑‍💻 Update Profile:-

/**
 * @swagger
 * /api/v1/user/update-profile:
 *   put:
 *     summary: Update user profile details
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *                 example: Rahul Sharma
 *               email:
 *                 type: string
 *                 example: rahul@gmail.com
 *               contact:
 *                 type: number
 *                 example: 9876543210
 *     responses:
 *       200:
 *         description: Account details updated successfully
 */


// 🖼️ Update Avatar:-

/**
 * @swagger
 * /api/v1/user/update-avatar:
 *   put:
 *     summary: Update user avatar
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - avatar
 *             properties:
 *               avatar:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Avatar updated successfully
 */


// 👤 Get Current User:-

/**
 * @swagger
 * /api/v1/user/current-user/{userId}:
 *   get:
 *     summary: Get current logged-in user details
 *     tags: [Users]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Current user fetched successfully
 *       404:
 *         description: User not found
 */