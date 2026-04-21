import { useState, useEffect, useMemo } from "react";
import { BookOpen, Users, RotateCcw, Search, Plus, X, CheckCircle, Clock, AlertCircle, BarChart2, BookMarked, ChevronRight, Trash2, LogIn, LogOut } from "lucide-react";

const INITIAL_BOOKS = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", isbn: "978-0743273565", copies: 3, available: 2 },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Classic", isbn: "978-0061935466", copies: 2, available: 1 },
  { id: 3, title: "1984", author: "George Orwell", genre: "Dystopian", isbn: "978-0451524935", copies: 4, available: 4 },
  { id: 4, title: "The Alchemist", author: "Paulo Coelho", genre: "Adventure", isbn: "978-0062315007", copies: 3, available: 3 },
  { id: 5, title: "Sapiens", author: "Yuval Noah Harari", genre: "Non-Fiction", isbn: "978-0062316110", copies: 2, available: 0 },
  { id: 6, title: "Atomic Habits", author: "James Clear", genre: "Self-Help", isbn: "978-0735211292", copies: 5, available: 3 },
  { id: 7, title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", isbn: "978-0441013593", copies: 2, available: 2 },
  { id: 8, title: "The Midnight Library", author: "Matt Haig", genre: "Fiction", isbn: "978-0525559474", copies: 3, available: 1 },
];

const INITIAL_MEMBERS = [
  { id: 1, name: "Aarav Sharma", email: "aarav@email.com", phone: "9876543210", joined: "2024-01-15", active: true },
  { id: 2, name: "Priya Nair", email: "priya@email.com", phone: "9123456789", joined: "2024-02-20", active: true },
  { id: 3, name: "Rohan Mehta", email: "rohan@email.com", phone: "9988776655", joined: "2024-03-10", active: true },
  { id: 4, name: "Kavya Reddy", email: "kavya@email.com", phone: "9000111222", joined: "2024-04-05", active: true },
];

const INITIAL_TRANSACTIONS = [
  { id: 1, bookId: 1, memberId: 2, bookTitle: "The Great Gatsby", memberName: "Priya Nair", borrowDate: "2025-04-01", dueDate: "2025-04-15", returnDate: null, status: "borrowed" },
  { id: 2, bookId: 5, memberId: 1, bookTitle: "Sapiens", memberName: "Aarav Sharma", borrowDate: "2025-04-03", dueDate: "2025-04-17", returnDate: null, status: "borrowed" },
  { id: 3, bookId: 5, memberId: 3, bookTitle: "Sapiens", memberName: "Rohan Mehta", borrowDate: "2025-03-20", dueDate: "2025-04-03", returnDate: null, status: "overdue" },
  { id: 4, bookId: 8, memberId: 4, bookTitle: "The Midnight Library", memberName: "Kavya Reddy", borrowDate: "2025-04-10", dueDate: "2025-04-24", returnDate: null, status: "borrowed" },
  { id: 5, bookId: 2, memberId: 1, bookTitle: "To Kill a Mockingbird", memberName: "Aarav Sharma", borrowDate: "2025-03-01", dueDate: "2025-03-15", returnDate: "2025-03-14", status: "returned" },
];

const GENRES = ["All", "Classic", "Dystopian", "Adventure", "Non-Fiction", "Self-Help", "Sci-Fi", "Fiction", "Mystery", "Romance", "Biography"];

const genreColors = {
  Classic: { bg: "#FFF7ED", text: "#9A3412", border: "#FED7AA" },
  Dystopian: { bg: "#F5F3FF", text: "#5B21B6", border: "#DDD6FE" },
  Adventure: { bg: "#ECFDF5", text: "#065F46", border: "#A7F3D0" },
  "Non-Fiction": { bg: "#EFF6FF", text: "#1E40AF", border: "#BFDBFE" },
  "Self-Help": { bg: "#FFF1F2", text: "#9F1239", border: "#FECDD3" },
  "Sci-Fi": { bg: "#F0FDF4", text: "#14532D", border: "#BBF7D0" },
  Fiction: { bg: "#FEFCE8", text: "#713F12", border: "#FEF08A" },
  Mystery: { bg: "#F8FAFC", text: "#334155", border: "#CBD5E1" },
  Romance: { bg: "#FDF2F8", text: "#831843", border: "#F9A8D4" },
  Biography: { bg: "#F0F9FF", text: "#0C4A6E", border: "#BAE6FD" },
};

function Badge({ genre }) {
  const c = genreColors[genre] || { bg: "#F3F4F6", text: "#374151", border: "#D1D5DB" };
  return (
    <span style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}`, padding: "2px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, letterSpacing: 0.3 }}>
      {genre}
    </span>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
      <div style={{ background: "var(--color-background-primary)", borderRadius: 16, padding: "28px 32px", width: "100%", maxWidth: 480, boxShadow: "0 8px 32px rgba(0,0,0,0.18)", border: "0.5px solid var(--color-border-tertiary)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: "var(--color-text-primary)" }}>{title}</h2>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-text-secondary)", padding: 4 }}><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color, sub }) {
  return (
    <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, padding: "20px 22px", display: "flex", gap: 14, alignItems: "flex-start" }}>
      <div style={{ background: color + "18", borderRadius: 10, padding: 10, flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 13, color: "var(--color-text-secondary)", marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 26, fontWeight: 700, color: "var(--color-text-primary)", lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 4 }}>{sub}</div>}
      </div>
    </div>
  );
}

export default function LibraryApp() {
  const [tab, setTab] = useState("dashboard");
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});
  const [toast, setToast] = useState(null);
  const [memberSearch, setMemberSearch] = useState("");
  const [txSearch, setTxSearch] = useState("");

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const filteredBooks = useMemo(() => books.filter(b => {
    const s = search.toLowerCase();
    const matchSearch = !s || b.title.toLowerCase().includes(s) || b.author.toLowerCase().includes(s) || b.isbn.includes(s);
    const matchGenre = genreFilter === "All" || b.genre === genreFilter;
    return matchSearch && matchGenre;
  }), [books, search, genreFilter]);

  const filteredMembers = useMemo(() => members.filter(m => {
    const s = memberSearch.toLowerCase();
    return !s || m.name.toLowerCase().includes(s) || m.email.toLowerCase().includes(s);
  }), [members, memberSearch]);

  const filteredTx = useMemo(() => transactions.filter(t => {
    const s = txSearch.toLowerCase();
    return !s || t.bookTitle.toLowerCase().includes(s) || t.memberName.toLowerCase().includes(s);
  }), [transactions, txSearch]);

  const stats = useMemo(() => ({
    totalBooks: books.reduce((a, b) => a + b.copies, 0),
    available: books.reduce((a, b) => a + b.available, 0),
    members: members.filter(m => m.active).length,
    borrowed: transactions.filter(t => t.status === "borrowed").length,
    overdue: transactions.filter(t => t.status === "overdue").length,
    returned: transactions.filter(t => t.status === "returned").length,
  }), [books, members, transactions]);

  const handleAddBook = () => {
    if (!form.title || !form.author) return;
    const newBook = { id: Date.now(), title: form.title, author: form.author, genre: form.genre || "Fiction", isbn: form.isbn || "N/A", copies: parseInt(form.copies) || 1, available: parseInt(form.copies) || 1 };
    setBooks(prev => [...prev, newBook]);
    setModal(null); setForm({});
    showToast(`"${newBook.title}" added to library!`);
  };

  const handleAddMember = () => {
    if (!form.name || !form.email) return;
    const newMember = { id: Date.now(), name: form.name, email: form.email, phone: form.phone || "-", joined: new Date().toISOString().split("T")[0], active: true };
    setMembers(prev => [...prev, newMember]);
    setModal(null); setForm({});
    showToast(`Member "${newMember.name}" registered!`);
  };

  const handleBorrow = () => {
    if (!form.bookId || !form.memberId) return;
    const book = books.find(b => b.id === parseInt(form.bookId));
    const member = members.find(m => m.id === parseInt(form.memberId));
    if (!book || book.available < 1) { showToast("No copies available!", "error"); return; }
    const due = new Date(); due.setDate(due.getDate() + 14);
    const tx = { id: Date.now(), bookId: book.id, memberId: member.id, bookTitle: book.title, memberName: member.name, borrowDate: new Date().toISOString().split("T")[0], dueDate: due.toISOString().split("T")[0], returnDate: null, status: "borrowed" };
    setTransactions(prev => [...prev, tx]);
    setBooks(prev => prev.map(b => b.id === book.id ? { ...b, available: b.available - 1 } : b));
    setModal(null); setForm({});
    showToast(`"${book.title}" borrowed by ${member.name}!`);
  };

  const handleReturn = (txId) => {
    const tx = transactions.find(t => t.id === txId);
    if (!tx) return;
    setTransactions(prev => prev.map(t => t.id === txId ? { ...t, status: "returned", returnDate: new Date().toISOString().split("T")[0] } : t));
    setBooks(prev => prev.map(b => b.id === tx.bookId ? { ...b, available: b.available + 1 } : b));
    showToast(`"${tx.bookTitle}" returned successfully!`);
  };

  const handleDeleteBook = (id) => {
    const b = books.find(x => x.id === id);
    setBooks(prev => prev.filter(x => x.id !== id));
    showToast(`"${b.title}" removed from catalog.`, "info");
  };

  const handleDeleteMember = (id) => {
    const m = members.find(x => x.id === id);
    setMembers(prev => prev.filter(x => x.id !== id));
    showToast(`Member "${m.name}" removed.`, "info");
  };

  const navItems = [
    { key: "dashboard", label: "Dashboard", icon: <BarChart2 size={16} /> },
    { key: "books", label: "Books", icon: <BookOpen size={16} /> },
    { key: "members", label: "Members", icon: <Users size={16} /> },
    { key: "transactions", label: "Transactions", icon: <BookMarked size={16} /> },
  ];

  const inputStyle = { width: "100%", padding: "9px 12px", borderRadius: 8, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-secondary)", color: "var(--color-text-primary)", fontSize: 14, boxSizing: "border-box", outline: "none", marginBottom: 12 };
  const labelStyle = { fontSize: 12, color: "var(--color-text-secondary)", fontWeight: 600, marginBottom: 4, display: "block", letterSpacing: 0.4 };
  const btnPrimary = { background: "#2563EB", color: "#fff", border: "none", borderRadius: 8, padding: "10px 22px", fontWeight: 600, fontSize: 14, cursor: "pointer", letterSpacing: 0.2 };
  const btnSecondary = { background: "var(--color-background-secondary)", color: "var(--color-text-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 8, padding: "10px 22px", fontWeight: 500, fontSize: 14, cursor: "pointer" };

  return (
    <div style={{ fontFamily: "var(--font-sans)", minHeight: "100vh", background: "var(--color-background-tertiary)" }}>
      {toast && (
        <div style={{ position: "fixed", top: 20, right: 20, zIndex: 9999, background: toast.type === "error" ? "#FEF2F2" : toast.type === "info" ? "#EFF6FF" : "#F0FDF4", color: toast.type === "error" ? "#991B1B" : toast.type === "info" ? "#1E40AF" : "#14532D", border: `1px solid ${toast.type === "error" ? "#FECACA" : toast.type === "info" ? "#BFDBFE" : "#BBF7D0"}`, borderRadius: 10, padding: "12px 18px", fontSize: 14, fontWeight: 500, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: 8 }}>
          {toast.type === "error" ? <AlertCircle size={15} /> : <CheckCircle size={15} />}
          {toast.msg}
        </div>
      )}

      <div style={{ display: "flex", minHeight: "100vh" }}>
        {/* Sidebar */}
        <div style={{ width: 220, background: "var(--color-background-primary)", borderRight: "0.5px solid var(--color-border-tertiary)", display: "flex", flexDirection: "column", padding: "0 0 20px 0", flexShrink: 0 }}>
          <div style={{ padding: "22px 20px 18px", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ background: "#2563EB", borderRadius: 8, padding: 7, display: "flex" }}>
                <BookOpen size={16} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--color-text-primary)" }}>LibraryOS</div>
                <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>Management System</div>
              </div>
            </div>
          </div>
          <nav style={{ padding: "12px 12px 0", flex: 1 }}>
            {navItems.map(item => (
              <button key={item.key} onClick={() => setTab(item.key)} style={{ width: "100%", textAlign: "left", display: "flex", alignItems: "center", gap: 10, padding: "9px 12px", borderRadius: 8, border: "none", cursor: "pointer", marginBottom: 2, fontSize: 14, fontWeight: tab === item.key ? 600 : 400, background: tab === item.key ? "#EFF6FF" : "transparent", color: tab === item.key ? "#2563EB" : "var(--color-text-secondary)", transition: "all 0.15s" }}>
                {item.icon} {item.label}
                {tab === item.key && <ChevronRight size={14} style={{ marginLeft: "auto" }} />}
              </button>
            ))}
          </nav>
          <div style={{ padding: "0 12px" }}>
            <div style={{ background: "var(--color-background-secondary)", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 11, color: "var(--color-text-secondary)", marginBottom: 6, fontWeight: 600 }}>QUICK STATS</div>
              <div style={{ fontSize: 13, color: "var(--color-text-primary)", display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>Books</span><span style={{ fontWeight: 600 }}>{books.length}</span></div>
              <div style={{ fontSize: 13, color: "var(--color-text-primary)", display: "flex", justifyContent: "space-between", marginBottom: 4 }}><span>Members</span><span style={{ fontWeight: 600 }}>{members.length}</span></div>
              <div style={{ fontSize: 13, color: "#DC2626", display: "flex", justifyContent: "space-between" }}><span>Overdue</span><span style={{ fontWeight: 700 }}>{stats.overdue}</span></div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div style={{ flex: 1, overflow: "auto" }}>
          <div style={{ padding: "28px 32px", maxWidth: 1100 }}>

            {/* DASHBOARD */}
            {tab === "dashboard" && (
              <div>
                <div style={{ marginBottom: 28 }}>
                  <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "var(--color-text-primary)" }}>Dashboard</h1>
                  <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: 14 }}>Welcome back! Here's your library at a glance.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 28 }}>
                  <StatCard icon={<BookOpen size={20} color="#2563EB" />} label="Total Books" value={stats.totalBooks} color="#2563EB" sub={`${books.length} titles`} />
                  <StatCard icon={<CheckCircle size={20} color="#059669" />} label="Available" value={stats.available} color="#059669" sub="Ready to borrow" />
                  <StatCard icon={<Users size={20} color="#7C3AED" />} label="Members" value={stats.members} color="#7C3AED" sub="Active accounts" />
                  <StatCard icon={<BookMarked size={20} color="#D97706" />} label="Borrowed" value={stats.borrowed} color="#D97706" sub="Currently out" />
                  <StatCard icon={<AlertCircle size={20} color="#DC2626" />} label="Overdue" value={stats.overdue} color="#DC2626" sub="Needs follow-up" />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                  <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, padding: "20px 22px" }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)" }}>Recent Transactions</h3>
                    {transactions.slice(-4).reverse().map(tx => (
                      <div key={tx.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 0", borderBottom: "0.5px solid var(--color-border-tertiary)" }}>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{tx.bookTitle}</div>
                          <div style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{tx.memberName}</div>
                        </div>
                        <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 99, background: tx.status === "returned" ? "#F0FDF4" : tx.status === "overdue" ? "#FEF2F2" : "#FFF7ED", color: tx.status === "returned" ? "#14532D" : tx.status === "overdue" ? "#991B1B" : "#92400E" }}>
                          {tx.status}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, padding: "20px 22px" }}>
                    <h3 style={{ margin: "0 0 16px", fontSize: 15, fontWeight: 600, color: "var(--color-text-primary)" }}>Popular Genres</h3>
                    {Object.entries(books.reduce((acc, b) => { acc[b.genre] = (acc[b.genre] || 0) + b.copies; return acc; }, {})).slice(0, 5).map(([genre, count]) => (
                      <div key={genre} style={{ marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                          <span style={{ color: "var(--color-text-primary)", fontWeight: 500 }}>{genre}</span>
                          <span style={{ color: "var(--color-text-secondary)" }}>{count} copies</span>
                        </div>
                        <div style={{ height: 5, background: "var(--color-background-secondary)", borderRadius: 99 }}>
                          <div style={{ height: "100%", width: `${Math.min(100, (count / 5) * 100)}%`, background: "#2563EB", borderRadius: 99 }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* BOOKS */}
            {tab === "books" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
                  <div>
                    <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "var(--color-text-primary)" }}>Book Catalog</h1>
                    <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: 14 }}>{books.length} titles · {stats.totalBooks} total copies</p>
                  </div>
                  <button onClick={() => { setModal("addBook"); setForm({}); }} style={{ ...btnPrimary, display: "flex", alignItems: "center", gap: 6 }}>
                    <Plus size={15} /> Add Book
                  </button>
                </div>
                <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
                  <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
                    <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)" }} />
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by title, author, ISBN…" style={{ ...inputStyle, paddingLeft: 34, marginBottom: 0 }} />
                  </div>
                  <select value={genreFilter} onChange={e => setGenreFilter(e.target.value)} style={{ ...inputStyle, marginBottom: 0, width: "auto", minWidth: 130 }}>
                    {GENRES.map(g => <option key={g}>{g}</option>)}
                  </select>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 14 }}>
                  {filteredBooks.map(book => (
                    <div key={book.id} style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, padding: "18px 20px", display: "flex", flexDirection: "column", gap: 10 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: 15, color: "var(--color-text-primary)", marginBottom: 2, lineHeight: 1.3 }}>{book.title}</div>
                          <div style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>by {book.author}</div>
                        </div>
                        <button onClick={() => handleDeleteBook(book.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#DC2626", opacity: 0.6, padding: 2, marginLeft: 4 }}><Trash2 size={14} /></button>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Badge genre={book.genre} />
                      </div>
                      <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>ISBN: {book.isbn}</div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 8, borderTop: "0.5px solid var(--color-border-tertiary)" }}>
                        <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{book.copies} copies total</span>
                        <span style={{ fontSize: 13, fontWeight: 700, color: book.available > 0 ? "#059669" : "#DC2626" }}>
                          {book.available > 0 ? `${book.available} available` : "All borrowed"}
                        </span>
                      </div>
                      <div style={{ height: 4, background: "var(--color-background-secondary)", borderRadius: 99 }}>
                        <div style={{ height: "100%", width: `${(book.available / book.copies) * 100}%`, background: book.available > 0 ? "#059669" : "#DC2626", borderRadius: 99, transition: "width 0.4s" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MEMBERS */}
            {tab === "members" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
                  <div>
                    <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "var(--color-text-primary)" }}>Members</h1>
                    <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: 14 }}>{members.length} registered members</p>
                  </div>
                  <button onClick={() => { setModal("addMember"); setForm({}); }} style={{ ...btnPrimary, display: "flex", alignItems: "center", gap: 6 }}>
                    <Plus size={15} /> Add Member
                  </button>
                </div>
                <div style={{ position: "relative", maxWidth: 360, marginBottom: 18 }}>
                  <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)" }} />
                  <input value={memberSearch} onChange={e => setMemberSearch(e.target.value)} placeholder="Search members…" style={{ ...inputStyle, paddingLeft: 34, marginBottom: 0 }} />
                </div>
                <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, overflow: "hidden" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--color-background-secondary)" }}>
                        {["Member", "Email", "Phone", "Joined", "Books Borrowed", ""].map(h => (
                          <th key={h} style={{ padding: "11px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", letterSpacing: 0.4, borderBottom: "0.5px solid var(--color-border-tertiary)" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMembers.map((m, i) => {
                        const borrowed = transactions.filter(t => t.memberId === m.id && t.status !== "returned").length;
                        const initials = m.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2);
                        return (
                          <tr key={m.id} style={{ borderBottom: i < filteredMembers.length - 1 ? "0.5px solid var(--color-border-tertiary)" : "none" }}>
                            <td style={{ padding: "12px 16px" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#EFF6FF", color: "#2563EB", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700 }}>{initials}</div>
                                <span style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)" }}>{m.name}</span>
                              </div>
                            </td>
                            <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--color-text-secondary)" }}>{m.email}</td>
                            <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--color-text-secondary)" }}>{m.phone}</td>
                            <td style={{ padding: "12px 16px", fontSize: 13, color: "var(--color-text-secondary)" }}>{m.joined}</td>
                            <td style={{ padding: "12px 16px" }}>
                              <span style={{ fontSize: 13, fontWeight: 600, color: borrowed > 0 ? "#D97706" : "var(--color-text-secondary)" }}>{borrowed}</span>
                            </td>
                            <td style={{ padding: "12px 16px" }}>
                              <button onClick={() => handleDeleteMember(m.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "#DC2626", opacity: 0.7 }}><Trash2 size={14} /></button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TRANSACTIONS */}
            {tab === "transactions" && (
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 22 }}>
                  <div>
                    <h1 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 700, color: "var(--color-text-primary)" }}>Transactions</h1>
                    <p style={{ margin: 0, color: "var(--color-text-secondary)", fontSize: 14 }}>Borrow and return history</p>
                  </div>
                  <button onClick={() => { setModal("borrow"); setForm({}); }} style={{ ...btnPrimary, display: "flex", alignItems: "center", gap: 6 }}>
                    <LogOut size={15} /> Issue Book
                  </button>
                </div>
                <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                  {[{ label: "All", count: transactions.length }, { label: "Borrowed", count: stats.borrowed }, { label: "Overdue", count: stats.overdue }, { label: "Returned", count: stats.returned }].map(s => (
                    <div key={s.label} style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 8, padding: "7px 14px", fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)", display: "flex", gap: 6, alignItems: "center" }}>
                      {s.label}: <span style={{ fontWeight: 700, color: s.label === "Overdue" ? "#DC2626" : "var(--color-text-primary)" }}>{s.count}</span>
                    </div>
                  ))}
                </div>
                <div style={{ position: "relative", maxWidth: 360, marginBottom: 16 }}>
                  <Search size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-secondary)" }} />
                  <input value={txSearch} onChange={e => setTxSearch(e.target.value)} placeholder="Search transactions…" style={{ ...inputStyle, paddingLeft: 34, marginBottom: 0 }} />
                </div>
                <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 14, overflow: "hidden" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead>
                      <tr style={{ background: "var(--color-background-secondary)" }}>
                        {["Book", "Member", "Borrow Date", "Due Date", "Status", "Action"].map(h => (
                          <th key={h} style={{ padding: "11px 14px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "var(--color-text-secondary)", letterSpacing: 0.4, borderBottom: "0.5px solid var(--color-border-tertiary)" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredTx.map((tx, i) => (
                        <tr key={tx.id} style={{ borderBottom: i < filteredTx.length - 1 ? "0.5px solid var(--color-border-tertiary)" : "none" }}>
                          <td style={{ padding: "11px 14px", fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{tx.bookTitle}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: "var(--color-text-secondary)" }}>{tx.memberName}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: "var(--color-text-secondary)" }}>{tx.borrowDate}</td>
                          <td style={{ padding: "11px 14px", fontSize: 13, color: tx.status === "overdue" ? "#DC2626" : "var(--color-text-secondary)", fontWeight: tx.status === "overdue" ? 600 : 400 }}>{tx.dueDate}</td>
                          <td style={{ padding: "11px 14px" }}>
                            <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 99, background: tx.status === "returned" ? "#F0FDF4" : tx.status === "overdue" ? "#FEF2F2" : "#FFF7ED", color: tx.status === "returned" ? "#14532D" : tx.status === "overdue" ? "#991B1B" : "#92400E" }}>
                              {tx.status === "borrowed" ? "Active" : tx.status === "overdue" ? "Overdue" : "Returned"}
                            </span>
                          </td>
                          <td style={{ padding: "11px 14px" }}>
                            {tx.status !== "returned" && (
                              <button onClick={() => handleReturn(tx.id)} style={{ display: "flex", alignItems: "center", gap: 5, background: "#F0FDF4", color: "#14532D", border: "0.5px solid #BBF7D0", borderRadius: 7, padding: "5px 10px", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>
                                <LogIn size={12} /> Return
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MODALS */}
      {modal === "addBook" && (
        <Modal title="Add New Book" onClose={() => setModal(null)}>
          <label style={labelStyle}>TITLE *</label>
          <input style={inputStyle} placeholder="Book title" value={form.title || ""} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
          <label style={labelStyle}>AUTHOR *</label>
          <input style={inputStyle} placeholder="Author name" value={form.author || ""} onChange={e => setForm(f => ({ ...f, author: e.target.value }))} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div>
              <label style={labelStyle}>GENRE</label>
              <select style={inputStyle} value={form.genre || "Fiction"} onChange={e => setForm(f => ({ ...f, genre: e.target.value }))}>
                {GENRES.filter(g => g !== "All").map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>COPIES</label>
              <input style={inputStyle} type="number" min="1" placeholder="1" value={form.copies || ""} onChange={e => setForm(f => ({ ...f, copies: e.target.value }))} />
            </div>
          </div>
          <label style={labelStyle}>ISBN</label>
          <input style={inputStyle} placeholder="978-XXXXXXXXXX" value={form.isbn || ""} onChange={e => setForm(f => ({ ...f, isbn: e.target.value }))} />
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <button style={btnSecondary} onClick={() => setModal(null)}>Cancel</button>
            <button style={btnPrimary} onClick={handleAddBook}>Add Book</button>
          </div>
        </Modal>
      )}

      {modal === "addMember" && (
        <Modal title="Register New Member" onClose={() => setModal(null)}>
          <label style={labelStyle}>FULL NAME *</label>
          <input style={inputStyle} placeholder="Member name" value={form.name || ""} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          <label style={labelStyle}>EMAIL *</label>
          <input style={inputStyle} type="email" placeholder="email@example.com" value={form.email || ""} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          <label style={labelStyle}>PHONE</label>
          <input style={inputStyle} placeholder="Phone number" value={form.phone || ""} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end", marginTop: 8 }}>
            <button style={btnSecondary} onClick={() => setModal(null)}>Cancel</button>
            <button style={btnPrimary} onClick={handleAddMember}>Register</button>
          </div>
        </Modal>
      )}

      {modal === "borrow" && (
        <Modal title="Issue a Book" onClose={() => setModal(null)}>
          <label style={labelStyle}>SELECT BOOK *</label>
          <select style={inputStyle} value={form.bookId || ""} onChange={e => setForm(f => ({ ...f, bookId: e.target.value }))}>
            <option value="">Choose a book…</option>
            {books.filter(b => b.available > 0).map(b => (
              <option key={b.id} value={b.id}>{b.title} ({b.available} available)</option>
            ))}
          </select>
          <label style={labelStyle}>SELECT MEMBER *</label>
          <select style={inputStyle} value={form.memberId || ""} onChange={e => setForm(f => ({ ...f, memberId: e.target.value }))}>
            <option value="">Choose a member…</option>
            {members.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <div style={{ background: "#EFF6FF", borderRadius: 8, padding: "10px 14px", fontSize: 13, color: "#1E40AF", marginBottom: 16 }}>
            Due date will be set to 14 days from today.
          </div>
          <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
            <button style={btnSecondary} onClick={() => setModal(null)}>Cancel</button>
            <button style={btnPrimary} onClick={handleBorrow}>Issue Book</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
