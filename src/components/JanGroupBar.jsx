import { JAN_BRANDS } from "../data/janBrands";
import { styles } from "../styles/styles";

export default function JanGroupBar() {
  return (
    <div className="jan-group-bar" style={styles.janGroupBar}>
      <div style={styles.janGroupBarInner}>
        {JAN_BRANDS.map((brand) =>
          brand.current ? (
            <div key={brand.id} style={styles.janGroupBarCurrent} className="jan-group-bar-current">
              <span style={styles.janGroupBarCurrentDot} />
              <span>{brand.name}</span>
            </div>
          ) : (
            <a
              key={brand.id}
              href={brand.href}
              target="_blank"
              rel="noreferrer"
              style={styles.janGroupBarTab}
              className="jan-group-bar-tab"
            >
              {brand.name}
            </a>
          )
        )}
      </div>
    </div>
  );
}
