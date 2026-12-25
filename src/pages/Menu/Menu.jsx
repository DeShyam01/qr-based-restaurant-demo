import TableBar from "../../components/TableBar";
import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import MenuItemSection from "../../components/MenuItemSection/MenuItemSection";
import "../../styles/Menu.css";

function Menu({ items = [] }) {
    const navigate = useNavigate();

    const handleSelectCategory = (foodCategory) => {
        navigate(`/menu/${foodCategory}`);
    };

    const { foodCategory } = useParams();

    const [search, setSearch] = useState("");
    const activeCategory = !foodCategory || foodCategory === "all" ? "All" : foodCategory;

    // Extract available food categories
    const categories = useMemo(() => {
        return [
            "All",
            ...new Set(
                items.map(item => item.category || item.type).filter(Boolean)
            )
        ];
    }, [items]);
    

    // Filter items
    const filteredItems = useMemo(() => {
        return items.filter(item => {
            const category = item.category || item.type;

            const matchesCategory =
                activeCategory === "All" || (category || "").trim().toLowerCase().replace(/\s+/g, "") === activeCategory.trim().toLowerCase();

            const matchesSearch =
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                (item.description || "")
                    .toLowerCase()
                    .includes(search.toLowerCase());

            // return matchesCategory && matchesSearch && item.special === true;
            if(activeCategory === "All" && search === ""){
                return matchesCategory && matchesSearch && item.special === true;
            } else {
                return matchesCategory && matchesSearch;
            }
        });
    }, [items, activeCategory, search]);

    // Group items by category
    const groupedItems = useMemo(() => {
        return filteredItems.reduce((groups, item) => {
            const category = item.category || item.type || "Other";

            if (!groups[category]) {
                groups[category] = [];
            }

            groups[category].push(item);

            return groups;
        }, {});
    }, [filteredItems]);

    return (
        <main className="menu">

            {/* Header */}
            <header className="menu__header">

                <div className="menu__header__container container">
                    {/* Topbar */}
                    <div className="menu__topbar">

                        <a href="/" className="menu__logo">
                            <span>THE</span>
                            FOODPLEX
                        </a>

                    </div>

                    <TableBar menu />
                    {/* Search */}
                    <div className="menu__search">
                        <span className="menu__searchIcon">⌕</span>

                        <input
                            type="text"
                            placeholder="Search starters, Chinese, sweets..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />

                        {search && (
                            <button onClick={() => setSearch("")}>
                                ×
                            </button>
                        )}
                    </div>

                    {/* Category Navigation */}
                    <nav className="menu__categories">
                        {categories.map(category => (
                            <button
                                key={category}
                                className={`menu__category ${
                                    activeCategory === (category ==="All" ? "All" : category.trim().toLowerCase().replace(/\s+/g, ""))
                                        ? "menu__category--active"
                                        : ""
                                }`}
                                onClick={() => handleSelectCategory(category.trim().toLowerCase().replace(/\s+/g, ""))}
                            >
                                {category}
                            </button>
                        ))}
                    </nav>
                </div>

            </header>

            {/* Menu Sections */}
            <section className="menu__content">

                {Object.entries(groupedItems).length > 0 ? (
                    Object.entries(groupedItems).map(([category, foodItems]) => (
                        <MenuItemSection
                            key={category}
                            type={category}
                            items={foodItems}
                            isActive={activeCategory !== "All"}
                        />
                    ))
                ) : (
                    <div className="menu__empty">
                        <h3>No special dishes found</h3>
                        <p>Try another search or category.</p>
                    </div>
                )}

            </section>

        </main>
    );
}

export default Menu;