<?php
// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set headers for CORS and JSON response
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit();
}

// Function to sanitize input
function sanitize_input($data) {
    $data = trim($data);
    $data = stripslashes($data);
    $data = htmlspecialchars($data);
    return $data;
}

// Function to validate email
function is_valid_email($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL);
}

// Get and sanitize form data
$name = isset($_POST['name']) ? sanitize_input($_POST['name']) : '';
$email = isset($_POST['email']) ? sanitize_input($_POST['email']) : '';
$phone = isset($_POST['phone']) ? sanitize_input($_POST['phone']) : '';
$message = isset($_POST['message']) ? sanitize_input($_POST['message']) : '';

// Validate required fields
$errors = [];

if (empty($name)) {
    $errors[] = 'Name is required';
}

if (empty($email)) {
    $errors[] = 'Email is required';
} elseif (!is_valid_email($email)) {
    $errors[] = 'Please enter a valid email address';
}

if (empty($message)) {
    $errors[] = 'Message is required';
}

// Check for minimum lengths
if (strlen($name) < 2) {
    $errors[] = 'Name must be at least 2 characters long';
}

if (strlen($message) < 10) {
    $errors[] = 'Message must be at least 10 characters long';
}

// If there are validation errors, return them
if (!empty($errors)) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => 'Validation failed',
        'errors' => $errors
    ]);
    exit();
}

// Prepare message data
$message_data = [
    'timestamp' => date('Y-m-d H:i:s'),
    'name' => $name,
    'email' => $email,
    'phone' => $phone,
    'message' => $message,
    'ip' => $_SERVER['REMOTE_ADDR'] ?? 'unknown'
];

// Save to JSON file
$messages_file = 'messages.json';

// Read existing messages
$messages = [];
if (file_exists($messages_file)) {
    $json_content = file_get_contents($messages_file);
    if ($json_content !== false) {
        $messages = json_decode($json_content, true) ?? [];
    }
}

// Add new message
$messages[] = $message_data;

// Save back to file
$json_output = json_encode($messages, JSON_PRETTY_PRINT);
if (file_put_contents($messages_file, $json_output) === false) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to save message']);
    exit();
}

// Optional: Send email notification (requires mail server configuration)
$email_sent = false;
if (function_exists('mail')) {
    $to = 'makalosherrif8@gmail.com'; // Your email address
    $subject = 'New Contact Form Message from ' . $name;
    $email_message = "Name: $name\n";
    $email_message .= "Email: $email\n";
    $email_message .= "Phone: $phone\n\n";
    $email_message .= "Message:\n$message\n\n";
    $email_message .= "Sent at: " . $message_data['timestamp'];

    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    $email_sent = mail($to, $subject, $email_message, $headers);
}

// Return success response
http_response_code(200);
echo json_encode([
    'success' => true,
    'message' => '🎉 Thanks for reaching out! Your message has been received successfully. I\'ll get back to you within 24 hours. 🚀',
    'email_sent' => $email_sent
]);
?>