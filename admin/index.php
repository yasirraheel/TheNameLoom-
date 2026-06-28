<?php
session_start();
if (!isset($_SESSION['admin'])) {
    header("Location: login.php");
    exit;
}

$templates_file = '../data/templates.json';
$templates = json_decode(file_get_contents($templates_file), true) ?: [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['action'])) {
        if ($_POST['action'] === 'add') {
            $new_template = trim($_POST['template']);
            if (!empty($new_template)) {
                array_unshift($templates, $new_template);
                file_put_contents($templates_file, json_encode($templates, JSON_PRETTY_PRINT));
                $msg = "Template added successfully!";
            }
        } elseif ($_POST['action'] === 'delete') {
            $index = (int)$_POST['index'];
            if (isset($templates[$index])) {
                unset($templates[$index]);
                $templates = array_values($templates);
                file_put_contents($templates_file, json_encode($templates, JSON_PRETTY_PRINT));
                $msg = "Template deleted successfully!";
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Admin Panel - Stylish Name Generator</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" />
</head>
<body class="bg-light">
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container-fluid px-lg-5">
      <a class="navbar-brand" href="index.php">Admin Panel</a>
      <div class="ms-auto">
        <a class="btn btn-outline-light" href="logout.php">Logout</a>
      </div>
    </div>
  </nav>

  <div class="container py-5">
    <h2>Manage Nickname Templates</h2>
    <?php if(isset($msg)): ?>
        <div class="alert alert-success"><?= htmlspecialchars($msg) ?></div>
    <?php endif; ?>
    
    <div class="card mb-4 shadow-sm">
        <div class="card-body">
            <form method="post" class="d-flex gap-2">
                <input type="hidden" name="action" value="add">
                <input type="text" name="template" class="form-control" placeholder="Enter new template (use {name} for the name placeholder)" required>
                <button type="submit" class="btn btn-primary">Add</button>
            </form>
        </div>
    </div>
    
    <div class="card shadow-sm">
        <div class="card-body p-0">
            <table class="table table-hover mb-0">
                <thead class="table-light">
                    <tr>
                        <th>Template</th>
                        <th class="text-end">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach($templates as $index => $template): ?>
                    <tr>
                        <td class="align-middle"><?= htmlspecialchars($template) ?></td>
                        <td class="text-end">
                            <form method="post" class="d-inline">
                                <input type="hidden" name="action" value="delete">
                                <input type="hidden" name="index" value="<?= $index ?>">
                                <button type="submit" class="btn btn-sm btn-danger" onclick="return confirm('Are you sure?')">Delete</button>
                            </form>
                        </td>
                    </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    </div>
  </div>
</body>
</html>
