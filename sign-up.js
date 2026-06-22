// ===================== 全局DOM元素 =====================
const form = document.querySelector('#registerForm');
const username = document.querySelector('#username');
const password = document.querySelector('#password');
const confirmPassword = document.querySelector('#confirmPassword');
const email = document.querySelector('#email');
const phone = document.querySelector('#phone');

const strengthFill = document.querySelector('#strength-fill');
const togglePwdBtn = document.querySelector('.toggle-pwd');
const toggleConfirmPwdBtn = document.querySelector('.toggle-pwd-confirm');
const successMsg = document.getElementById('successMessage');

// ===================== 通用工具 =====================
function setError(groupId, msg) {
  const group = document.getElementById(groupId);
  group.classList.remove('success');
  group.classList.add('error');
  const feedback = group.querySelector('.feedback-msg');
  feedback.innerText = msg;
}

function setSuccess(groupId, msg) {
  const group = document.getElementById(groupId);
  group.classList.remove('error');
  group.classList.add('success');
  const feedback = group.querySelector('.feedback-msg');
  feedback.innerText = msg;
}

// ===================== 各字段校验函数 =====================
function checkUsername() {
  const val = username.value.trim();
  const reg = /^[a-zA-Z]\w{3,15}$/;
  const groupId = 'group-username';

  if (val === '') {
    setError(groupId, '用户名不能为空');
    return false;
  }
  if (!reg.test(val)) {
    setError(groupId, '4-16位，字母开头，仅字母数字下划线');
    return false;
  }
  setSuccess(groupId, '✔ 用户名可用');
  return true;
}

function checkPwd() {
  const val = password.value;
  const groupId = 'group-password';

  // 密码长度不足
  if (val.length < 8) {
    setError(groupId, '密码至少8位');
    // 强度条置空
    strengthFill.style.width = '0%';
    strengthFill.style.background = '#cbd5e1';
    return false;
  }

  const hasLower = /[a-z]/.test(val);
  const hasUpper = /[A-Z]/.test(val);
  const hasNum = /\d/.test(val);
  if (!hasLower || !hasUpper || !hasNum) {
    setError(groupId, '密码必须同时包含大写、小写字母和数字');
    // 强度条置空
    strengthFill.style.width = '0%';
    strengthFill.style.background = '#cbd5e1';
    return false;
  }

  // 通过校验，显示成功文字
  setSuccess(groupId, '✔ 密码强度合格');

  // ---- 强度分级（直接修改 style，保证立即生效） ----
  let level = 0;
  if (hasLower) level++;
  if (hasUpper) level++;
  if (hasNum) level++;
  if (/[!@#$%^&*]/.test(val)) level++;

  let width, color;
  if (level <= 1) {
    width = '33%';
    color = '#ef4444';   // 弱 - 红色
  } else if (level === 2) {
    width = '66%';
    color = '#f59e0b';   // 中 - 橙色
  } else {
    width = '100%';
    color = '#22c55e';   // 强 - 绿色
  }
  strengthFill.style.width = width;
  strengthFill.style.background = color;

  return true;
}

function checkConfirm() {
  const pwdVal = password.value;
  const confirmVal = confirmPassword.value;
  const groupId = 'group-confirm';

  if (confirmVal === '') {
    setError(groupId, '请再次输入密码');
    return false;
  }
  if (confirmVal !== pwdVal) {
    setError(groupId, '两次密码输入不一致');
    return false;
  }
  setSuccess(groupId, '✔ 密码匹配');
  return true;
}

function checkEmail() {
  const val = email.value.trim();
  const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const groupId = 'group-email';

  if (val === '') {
    setError(groupId, '邮箱不能为空');
    return false;
  }
  if (!reg.test(val)) {
    setError(groupId, '邮箱格式错误');
    return false;
  }
  setSuccess(groupId, '✔ 邮箱格式正确');
  return true;
}

function checkPhone() {
  const val = phone.value.trim();
  // 若希望只要求1开头，可改为 /^1\d{10}$/
  const reg = /^1[3-9]\d{9}$/;
  const groupId = 'group-phone';

  if (val === '') {
    setError(groupId, '手机号不能为空');
    return false;
  }
  if (!reg.test(val)) {
    setError(groupId, '请输入11位正确手机号');
    return false;
  }
  setSuccess(groupId, '✔ 手机号有效');
  return true;
}

// ===================== 绑定事件 =====================
username.addEventListener('input', checkUsername);
password.addEventListener('input', checkPwd);
confirmPassword.addEventListener('input', checkConfirm);
email.addEventListener('blur', checkEmail);
phone.addEventListener('blur', checkPhone);

// ===================== 密码显示/隐藏 =====================
togglePwdBtn.addEventListener('click', function () {
  if (password.type === 'password') {
    password.type = 'text';
    this.innerText = '隐藏';
  } else {
    password.type = 'password';
    this.innerText = '显示';
  }
});
toggleConfirmPwdBtn.addEventListener('click', function () {
  if (confirmPassword.type === 'password') {
    confirmPassword.type = 'text';
    this.innerText = '隐藏';
  } else {
    confirmPassword.type = 'password';
    this.innerText = '显示';
  }
});

// ===================== 表单提交 =====================
form.addEventListener('submit', function (e) {
  e.preventDefault();

  const uResult = checkUsername();
  const pResult = checkPwd();
  const cResult = checkConfirm();
  const eResult = checkEmail();
  const phResult = checkPhone();

  if (uResult && pResult && cResult && eResult && phResult) {
    form.style.display = 'none';
    successMsg.style.display = 'block';
  } else {
    const firstError = document.querySelector('.form-group.error input');
    if (firstError) firstError.focus();
  }
});