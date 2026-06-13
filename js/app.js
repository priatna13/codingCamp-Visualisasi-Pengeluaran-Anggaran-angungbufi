// Aplikasi Visualisasi Pengeluaran & Anggaran
// Menggunakan localStorage untuk penyimpanan data

class ExpenseTracker {
    constructor() {
        this.transactions = [];
        this.categories = ['Makanan', 'Transportasi', 'Hiburan'];
        this.expenseLimit = null;
        this.chart = null;
        this.sortDirection = { amount: 'desc', category: 'asc' };
        
        this.initializeApp();
    }

    // Inisialisasi aplikasi
    initializeApp() {
        this.loadData();
        this.setupEventListeners();
        this.renderTransactions();
        this.updateBalance();
        this.initializeChart();
        this.loadDarkMode();
        this.updateTransactionCount();
        this.loadCategories();
    }

    // Muat data dari localStorage
    loadData() {
        const savedTransactions = localStorage.getItem('expenseTransactions');
        const savedLimit = localStorage.getItem('expenseLimit');
        const savedCategories = localStorage.getItem('customCategories');

        if (savedTransactions) {
            this.transactions = JSON.parse(savedTransactions);
        }

        if (savedLimit) {
            this.expenseLimit = parseFloat(savedLimit);
            document.getElementById('expenseLimit').value = this.expenseLimit;
        }

        if (savedCategories) {
            const customCategories = JSON.parse(savedCategories);
            this.categories = [...new Set(['Makanan', 'Transportasi', 'Hiburan', ...customCategories])];
        }
    }

    // Muat kategori dari localStorage
    loadCategories() {
        const categorySelect = document.getElementById('itemCategory');
        categorySelect.innerHTML = '<option value="">Pilih Kategori</option>';
        
        this.categories.forEach(category => {
            const option = document.createElement('option');
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });
    }

    // Simpan data ke localStorage
    saveData() {
        localStorage.setItem('expenseTransactions', JSON.stringify(this.transactions));
        localStorage.setItem('expenseLimit', this.expenseLimit);
        
        // Simpan hanya kategori kustom
        const customCategories = this.categories.filter(cat => 
            !['Makanan', 'Transportasi', 'Hiburan'].includes(cat)
        );
        localStorage.setItem('customCategories', JSON.stringify(customCategories));
    }

    // Setup event listeners
    setupEventListeners() {
        // Form submit
        document.getElementById('expenseForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTransaction();
        });

        // Delete transaction buttons (delegasi event)
        document.getElementById('transactionsList').addEventListener('click', (e) => {
            if (e.target.closest('.btn-delete')) {
                const id = e.target.closest('.transaction-item').dataset.id;
                this.deleteTransaction(id);
            }
        });

        // Sort buttons
        document.getElementById('sortByAmount').addEventListener('click', () => {
            this.sortTransactions('amount');
        });

        document.getElementById('sortByCategory').addEventListener('click', () => {
            this.sortTransactions('category');
        });

        // Dark mode toggle
        document.getElementById('darkModeToggle').addEventListener('change', (e) => {
            this.toggleDarkMode(e.target.checked);
        });

        // Set expense limit
        document.getElementById('setLimitBtn').addEventListener('click', () => {
            this.setExpenseLimit();
        });

        // Add custom category
        document.getElementById('addCategoryBtn').addEventListener('click', () => {
            this.addCustomCategory();
        });

        // Enter key untuk kategori kustom
        document.getElementById('newCategory').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.addCustomCategory();
            }
        });

        // Enter key untuk batas pengeluaran
        document.getElementById('expenseLimit').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                this.setExpenseLimit();
            }
        });
    }

    // Tambah transaksi baru
    addTransaction() {
        const name = document.getElementById('itemName').value.trim();
        const amount = parseFloat(document.getElementById('itemAmount').value);
        const category = document.getElementById('itemCategory').value;

        // Validasi
        if (!name || !amount || !category) {
            this.showNotification('Harap isi semua kolom!', 'error');
            return;
        }

        if (amount <= 0) {
            this.showNotification('Jumlah harus lebih dari 0!', 'error');
            return;
        }

        // Buat transaksi baru
        const transaction = {
            id: Date.now().toString(),
            name,
            amount,
            category,
            date: new Date().toLocaleDateString('id-ID'),
            timestamp: Date.now()
        };

        this.transactions.push(transaction);
        this.saveData();
        
        // Reset form
        document.getElementById('expenseForm').reset();
        
        // Update UI
        this.renderTransactions();
        this.updateBalance();
        this.updateChart();
        this.updateTransactionCount();
        
        // Cek jika melebihi batas
        this.checkExpenseLimit();
        
        this.showNotification('Transaksi berhasil ditambahkan!', 'success');
    }

    // Hapus transaksi
    deleteTransaction(id) {
        if (confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
            this.transactions = this.transactions.filter(transaction => transaction.id !== id);
            this.saveData();
            
            // Update UI
            this.renderTransactions();
            this.updateBalance();
            this.updateChart();
            this.updateTransactionCount();
            
            this.showNotification('Transaksi berhasil dihapus!', 'success');
        }
    }

    // Render daftar transaksi
    renderTransactions() {
        const transactionsList = document.getElementById('transactionsList');
        
        if (this.transactions.length === 0) {
            transactionsList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-receipt fa-3x"></i>
                    <p>Belum ada transaksi</p>
                    <p>Tambahkan transaksi pertama Anda!</p>
                </div>
            `;
            return;
        }

        transactionsList.innerHTML = '';
        
        this.transactions.forEach(transaction => {
            const transactionElement = document.createElement('div');
            transactionElement.className = `transaction-item ${transaction.category.toLowerCase()}`;
            transactionElement.dataset.id = transaction.id;
            
            // Cek apakah melebihi batas
            const totalAmount = this.transactions.reduce((sum, t) => sum + t.amount, 0);
            if (this.expenseLimit && totalAmount > this.expenseLimit) {
                transactionElement.classList.add('over-limit');
            }
            
            transactionElement.innerHTML = `
                <div class="transaction-info">
                    <h3>${transaction.name}</h3>
                    <p>
                        ${transaction.date}
                        <span class="category-badge ${transaction.category.toLowerCase()}">
                            ${transaction.category}
                        </span>
                    </p>
                </div>
                <div class="transaction-amount">Rp ${transaction.amount.toLocaleString('id-ID')}</div>
                <div class="transaction-actions">
                    <button class="btn-delete" title="Hapus transaksi">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
            
            transactionsList.appendChild(transactionElement);
        });
    }

    // Update saldo total
    updateBalance() {
        const total = this.transactions.reduce((sum, transaction) => sum + transaction.amount, 0);
        const balanceElement = document.getElementById('totalBalance');
        
        balanceElement.textContent = `Rp ${total.toLocaleString('id-ID')}`;
        
        // Tambahkan warna jika melebihi batas
        if (this.expenseLimit && total > this.expenseLimit) {
            balanceElement.style.color = '#f72585';
            balanceElement.innerHTML = `Rp ${total.toLocaleString('id-ID')} <i class="fas fa-exclamation-triangle"></i>`;
        } else {
            balanceElement.style.color = '';
        }
    }

    // Update jumlah transaksi
    updateTransactionCount() {
        document.getElementById('transactionCount').textContent = this.transactions.length;
    }

    // Sortir transaksi
    sortTransactions(type) {
        if (type === 'amount') {
            this.transactions.sort((a, b) => {
                return this.sortDirection.amount === 'asc' ? a.amount - b.amount : b.amount - a.amount;
            });
            this.sortDirection.amount = this.sortDirection.amount === 'asc' ? 'desc' : 'asc';
            document.getElementById('sortByAmount').innerHTML = 
                `<i class="fas fa-sort-amount-${this.sortDirection.amount === 'asc' ? 'down' : 'up'}"></i> Sortir Jumlah`;
        } else if (type === 'category') {
            this.transactions.sort((a, b) => {
                return this.sortDirection.category === 'asc' 
                    ? a.category.localeCompare(b.category)
                    : b.category.localeCompare(a.category);
            });
            this.sortDirection.category = this.sortDirection.category === 'asc' ? 'desc' : 'asc';
            document.getElementById('sortByCategory').innerHTML = 
                `<i class="fas fa-sort-alpha-${this.sortDirection.category === 'asc' ? 'down' : 'up'}"></i> Sortir Kategori`;
        }
        
        this.renderTransactions();
    }

    // Inisialisasi chart
    initializeChart() {
        const ctx = document.getElementById('expenseChart').getContext('2d');
        
        this.chart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: this.categories,
                datasets: [{
                    data: this.categories.map(category => 
                        this.transactions
                            .filter(t => t.category === category)
                            .reduce((sum, t) => sum + t.amount, 0)
                    ),
                    backgroundColor: [
                        'rgba(76, 201, 240, 0.8)',
                        'rgba(248, 150, 30, 0.8)',
                        'rgba(247, 37, 133, 0.8)',
                        'rgba(100, 200, 100, 0.8)',
                        'rgba(150, 100, 200, 0.8)',
                        'rgba(200, 150, 100, 0.8)'
                    ],
                    borderColor: [
                        'rgb(76, 201, 240)',
                        'rgb(248, 150, 30)',
                        'rgb(247, 37, 133)',
                        'rgb(100, 200, 100)',
                        'rgb(150, 100, 200)',
                        'rgb(200, 150, 100)'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 14
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = total > 0 ? Math.round((value / total) * 100) : 0;
                                return `${label}: Rp ${value.toLocaleString('id-ID')} (${percentage}%)`;
                            }
                        }
                    }
                }
            }
        });
        
        this.updateChartSummary();
    }

    // Update chart
    updateChart() {
        if (!this.chart) return;
        
        // Update data
        this.chart.data.datasets[0].data = this.categories.map(category => 
            this.transactions
                .filter(t => t.category === category)
                .reduce((sum, t) => sum + t.amount, 0)
        );
        
        // Update labels jika ada kategori baru
        if (this.categories.length !== this.chart.data.labels.length) {
            this.chart.data.labels = this.categories;
            
            // Tambahkan warna baru untuk kategori tambahan
            const newColors = this.generateColors(this.categories.length - this.chart.data.datasets[0].backgroundColor.length);
            this.chart.data.datasets[0].backgroundColor = [
                ...this.chart.data.datasets[0].backgroundColor.slice(0, 3),
                ...newColors
            ];
            this.chart.data.datasets[0].borderColor = [
                ...this.chart.data.datasets[0].borderColor.slice(0, 3),
                ...newColors.map(color => color.replace('0.8', '1'))
            ];
        }
        
        this.chart.update();
        this.updateChartSummary();
    }

    // Generate warna untuk kategori tambahan
    generateColors(count) {
        const colors = [];
        for (let i = 0; i < count; i++) {
            const hue = (i * 137.508) % 360; // Golden angle approximation
            colors.push(`hsla(${hue}, 70%, 60%, 0.8)`);
        }
        return colors;
    }

    // Update ringkasan chart
    updateChartSummary() {
        const summaryElement = document.getElementById('chartSummary');
        const total = this.transactions.reduce((sum, t) => sum + t.amount, 0);
        
        if (total === 0) {
            summaryElement.innerHTML = '<p>Belum ada data untuk ditampilkan</p>';
            return;
        }
        
        let summaryHTML = '<p><strong>Ringkasan Pengeluaran:</strong></p>';
        
        this.categories.forEach(category => {
            const categoryTotal = this.transactions
                .filter(t => t.category === category)
                .reduce((sum, t) => sum + t.amount, 0);
            
            if (categoryTotal > 0) {
                const percentage = Math.round((categoryTotal / total) * 100);
                summaryHTML += `
                    <p>
                        <span class="category-badge ${category.toLowerCase()}">${category}</span>: 
                        Rp ${categoryTotal.toLocaleString('id-ID')} (${percentage}%)
                    </p>
                `;
            }
        });
        
        summaryElement.innerHTML = summaryHTML;
    }

    // Toggle dark mode
    toggleDarkMode(enabled) {
        if (enabled) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('darkMode', 'disabled');
        }
    }

    // Load dark mode preference
    loadDarkMode() {
        const darkMode = localStorage.getItem('darkMode');
        const toggle = document.getElementById('darkModeToggle');
        
        if (darkMode === 'enabled') {
            document.body.classList.add('dark-mode');
            toggle.checked = true;
        }
    }

    // Set batas pengeluaran
    setExpenseLimit() {
        const limitInput = document.getElementById('expenseLimit');
        const limitValue = parseFloat(limitInput.value);
        
        if (limitValue && limitValue > 0) {
            this.expenseLimit = limitValue;
            this.saveData();
            this.checkExpenseLimit();
            this.showNotification(`Batas pengeluaran diatur: Rp ${limitValue.toLocaleString('id-ID')}`, 'success');
        } else if (limitInput.value.trim() === '') {
            this.expenseLimit = null;
            this.saveData();
            this.updateBalance();
            this.renderTransactions();
            this.showNotification('Batas pengeluaran dihapus', 'info');
        } else {
            this.showNotification('Masukkan batas yang valid!', 'error');
        }
    }

    // Cek apakah pengeluaran melebihi batas
    checkExpenseLimit() {
        if (!this.expenseLimit) return;
        
        const total = this.transactions.reduce((sum, t) => sum + t.amount, 0);
        
        if (total > this.expenseLimit) {
            this.showNotification(
                `Peringatan! Pengeluaran telah melebihi batas (Rp ${this.expenseLimit.toLocaleString('id-ID')})`, 
                'warning'
            );
            
            // Update UI untuk menunjukkan peringatan
            this.updateBalance();
            this.renderTransactions();
        }
    }

    // Tambah kategori kustom
    addCustomCategory() {
        const input = document.getElementById('newCategory');
        const categoryName = input.value.trim();
        
        if (!categoryName) {
            this.showNotification('Masukkan nama kategori!', 'error');
            return;
        }
        
        if (this.categories.includes(categoryName)) {
            this.showNotification('Kategori sudah ada!', 'error');
            return;
        }
        
        this.categories.push(categoryName);
        this.saveData();
        this.loadCategories();
        this.updateChart();
        
        input.value = '';
        this.showNotification(`Kategori "${categoryName}" berhasil ditambahkan!`, 'success');
    }

    // Tampilkan notifikasi
    showNotification(message, type = 'info') {
        // Hapus notifikasi sebelumnya
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Buat notifikasi baru
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        
        // Tambahkan ke body
        document.body.appendChild(notification);
        
        // Tampilkan dengan animasi
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Hilangkan setelah 3 detik
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }
}

// Tambahkan style untuk notifikasi
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 1000;
        transform: translateX(100%);
        opacity: 0;
        transition: transform 0.3s ease, opacity 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .notification.show {
        transform: translateX(0);
        opacity: 1;
    }
    
    .notification-success {
        background: linear-gradient(135deg, #4cc9f0, #4361ee);
        border-left: 4px solid #4cc9f0;
    }
    
    .notification-error {
        background: linear-gradient(135deg, #f72585, #b5179e);
        border-left: 4px solid #f72585;
    }
    
    .notification-warning {
        background: linear-gradient(135deg, #f8961e, #f3722c);
        border-left: 4px solid #f8961e;
    }
    
    .notification-info {
        background: linear-gradient(135deg, #4361ee, #3a0ca3);
        border-left: 4px solid #4361ee;
    }
    
    @media (max-width: 768px) {
        .notification {
            left: 20px;
            right: 20px;
            transform: translateY(-100%);
        }
        
        .notification.show {
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(notificationStyles);

// Inisialisasi aplikasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    new ExpenseTracker();
});