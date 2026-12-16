import StaticPhoto from "@/components/_shared/static-photo.component";
import Image from "next/image";
import { useContext } from "react";
import { GlobalContext } from "@/contexts/global.context";
import { buildSiteContactSummary } from "@/_assets/utils/contact.utils";
import { getVisibleDishCategories } from "@/_assets/utils/site-display.utils";
import ActionLinkComponent from "@/components/_shared/action-link.component";
import FooterComponent from "@/components/_shared/footer/footer.component";
import HeroOrnamentComponent from "@/components/_shared/hero-ornament.component";
import NavComponent from "@/components/_shared/nav/nav.component";
import ReservationCtaComponent from "@/components/_shared/reservation-cta.component";

const navigationItems = [
  { label: "Accueil", href: "/" },
  { label: "Carte & Menus", href: "/menus", active: true },
  { label: "Contact", href: "/contact" },
];


const qualityItems = [
  {
    title: "Cuisine maison",
    description:
      "Des plats faits maison à partir de produits frais et de saison.",
    iconSrc: "/img/pictos/6.png",
    iconAlt: "Pictogramme cuisine maison",
  },
  {
    title: "Service de brasserie",
    description:
      "Une équipe attentionnée pour un service chaleureux et efficace.",
    iconSrc: "/img/pictos/10.png",
    iconAlt: "Pictogramme service de brasserie",
  },
  {
    title: "Terrasse animée",
    description:
      "Profitez de notre terrasse ensoleillée, à deux pas de l’Opéra.",
    iconSrc: "/img/pictos/2.png",
    iconAlt: "Pictogramme terrasse",
  },
  {
    title: "Salle cosy à l’étage",
    description:
      "Un espace confortable pour vos repas de groupe ou en toute intimité.",
    iconSrc: "/img/pictos/4.png",
    iconAlt: "Pictogramme salle cosy",
  },
];

const categoryTabs = [
  {
    id: "formules",
    label: "Nos formules",
    iconSrc: "/img/pictos/37.png",
    iconAlt: "Pictogramme cloche de service",
  },
  {
    id: "partager",
    label: "À partager",
    iconSrc: "/img/pictos/38.png",
    iconAlt: "Pictogramme plats à partager",
  },
  {
    id: "incontournables",
    label: "Les incontournables",
    iconSrc: "/img/pictos/34.png",
    iconAlt: "Pictogramme viande et poisson",
  },
  {
    id: "gourmand",
    label: "Côté gourmand",
    iconSrc: "/img/pictos/12.png",
    iconAlt: "Pictogramme glace",
  },
];

function slugifyMenuValue(value, fallback = "section") {
  const normalizedValue = String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return normalizedValue || fallback;
}

function buildRuntimeCardSections(restaurantData) {
  const apiSections = getVisibleDishCategories(restaurantData).map(
    (category, index) => ({
      id: `menu-section-${slugifyMenuValue(category?.title, `api-${index + 1}`)}`,
      title: category.title,
      intro: category.description,
      items: (category.items || []).map((item) => ({
        name: item.name,
        details: item.description,
        price: item.price,
      })),
      subCategories: (category.subCategories || []).map((subCategory) => ({
        id: subCategory.id,
        title: subCategory.title,
        items: (subCategory.items || []).map((item) => ({
          name: item.name,
          details: item.description,
          price: item.price,
        })),
      })),
      showOrnament: true,
    }),
  );

  return apiSections;
}

function MenuCategoryTab({ item }) {
  return (
    <article className="la-menu__category-link">
      <Image
        src={item.iconSrc}
        alt={item.iconAlt}
        width={62}
        height={62}
        className="la-menu__category-icon"
      />
      <span className="la-menu__category-label">{item.label}</span>
    </article>
  );
}

function MenuSectionMarker({ eyebrow, title }) {
  return (
    <div className="la-menu__section-marker" data-print-section-title>
      <Image
        src="/img/pictos/5.png"
        alt=""
        aria-hidden="true"
        width={42}
        height={24}
        className="la-menu__section-marker-icon"
      />
      <p className="la-home__eyebrow">{eyebrow}</p>
      <div className="la-home__framed-title-row la-home__framed-title-row--with-lines la-menu__section-marker-row">
        <h2 className="la-home__section-title la-menu__section-marker-title">
          {title}
        </h2>
      </div>
    </div>
  );
}

function FormulaDish({ dish }) {
  return (
    <div data-print-dish className="la-menu__formula-copy">
      {dish.separatorBefore && (
        <p className="la-menu__formula-separator">{dish.separatorBefore}</p>
      )}
      <p className="la-menu__formula-description">
        {dish.name}{dish.supplement && <small> (+{dish.supplement})</small>}
        {dish.description && (
          <span className="block text-[0.85em] opacity-70">{dish.description}</span>
        )}
      </p>
    </div>
  );
}

function FormulaBlock({ block }) {
  const [firstDish, ...otherDishes] = block.dishes;

  return (
    <section className="la-menu__formula-block">
      <div className="la-menu__formula-lines" data-print-category-first-chunk>
        <div className={block.price ? "la-menu__formula-rate" : undefined}>
          <div className="la-menu__formula-copy">
            <h3 data-print-category-title className="la-menu__formula-item-title whitespace-pre-line">
              {block.title}
            </h3>
            {block.description && (
              <p className="la-menu__formula-description">{block.description}</p>
            )}
          </div>
          {block.price && <p className="la-menu__formula-price">{block.price}</p>}
        </div>
        {firstDish && <FormulaDish dish={firstDish} />}
      </div>
      {otherDishes.map((dish) => <FormulaDish key={dish.id} dish={dish} />)}
    </section>
  );
}

function FormulaStrip({ id, title, description, blocks, price, kind }) {
  const variant = kind === "single" ? "custom" : "options";

  return (
    <article
      id={id}
      className={`la-menu__lunch-strip is-${variant}`}
      data-print-menu-offer
    >
      <div className="la-menu__formula-header">
        <div data-print-title-price-row>
          <h2 className="la-contact__panel-title" data-print-title>
            {title}
          </h2>

          {price ? (
            <p
              className="la-menu__formula-price la-menu__formula-price--header"
              data-print-price
            >
              {price}
            </p>
          ) : null}
        </div>

        {description ? (
          <p className="la-menu__formula-subtitle">{description}</p>
        ) : null}
      </div>

      {blocks.length > 0 && (
        <div className="la-menu__formula-list">
          {blocks.map((block) => <FormulaBlock key={block.id} block={block} />)}
        </div>
      )}
    </article>
  );
}

function MenuListItem({ item }) {
  return (
    <div data-print-dish className="la-menu__list-item">
      <div>
        <p className="la-menu__list-name">{item.name}</p>
        {item.details ? (
          <p className="la-menu__list-details">{item.details}</p>
        ) : null}
      </div>
      <span className="la-menu__list-price">{item.price}</span>
    </div>
  );
}

function MenuSubCategory({ subCategory }) {
  const firstItem = subCategory.items[0];

  return (
    <section className="mt-8 first:mt-0">
      <div data-print-subcategory-first-chunk>
        <h4
          className="mb-4 text-center font-semibold uppercase tracking-[0.12em] text-[var(--la-burgundy)]"
          data-print-subcategory-title
        >
          {subCategory.title}
        </h4>
        {firstItem ? (
          <div className="la-menu__list-items">
            <MenuListItem item={firstItem} />
          </div>
        ) : null}
      </div>
      {subCategory.items.length > 1 ? (
        <div className="la-menu__list-items la-menu__list-items--continuation">
          {subCategory.items.slice(1).map((item) => (
            <MenuListItem
              key={`${subCategory.title}-${item.name}`}
              item={item}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

function MenuListCard({ column }) {
  const firstItems = column.items.slice(0, 2);
  const remainingItems = column.items.slice(2);

  return (
    <article id={column.id} className="la-menu__list-card">
      <div className="px-5 pb-6 pt-7 tablet:px-7 desktop:px-9">
        <div
          data-print-category-first-chunk
          data-print-category-without-dishes={
            column.items.length ? undefined : "true"
          }
        >
          <div className="la-menu__list-header">
            <h3 className="la-menu__list-heading" data-print-category-title>
              {column.title}
            </h3>

            {column.intro ? (
              <p className="la-menu__list-intro">{column.intro}</p>
            ) : null}
          </div>

          {firstItems.length > 0 ? (
            <div className="la-menu__list-items">
              {firstItems.map((item) => (
                <MenuListItem
                  key={`${column.title}-${item.name}`}
                  item={item}
                />
              ))}
            </div>
          ) : null}
        </div>

        {remainingItems.length > 0 ? (
          <div className="la-menu__list-items la-menu__list-items--continuation">
            {remainingItems.map((item) => (
              <MenuListItem key={`${column.title}-${item.name}`} item={item} />
            ))}
          </div>
        ) : null}

        {(column.subCategories || []).map((subCategory) => (
          <MenuSubCategory key={subCategory.id} subCategory={subCategory} />
        ))}

        {column.note ? (
          <p className="la-menu__list-note">{column.note}</p>
        ) : null}

        {column.showOrnament ? (
          <Image
            src="/img/pictos/5.png"
            alt=""
            aria-hidden="true"
            width={42}
            height={24}
            className="mx-auto mt-6 h-auto w-[34px]"
          />
        ) : null}
      </div>
    </article>
  );
}

function QualityCard({ item, index }) {
  return (
    <article
      className={`la-menu__quality-item ${index > 0 ? "is-separated" : ""}`}
    >
      <Image
        src={item.iconSrc}
        alt={item.iconAlt}
        width={70}
        height={70}
        className="mb-5 h-auto w-[58px]"
      />
      <h3 className="la-home__feature-title text-[24px]">{item.title}</h3>
      <p className="mx-auto mt-3 max-w-[228px] text-[16px] leading-[1.45] text-[rgba(86,57,44,0.86)]">
        {item.description}
      </p>
    </article>
  );
}

export default function MenusPageComponent({
  initialRestaurantData = null,
  menus,
  menusLoading,
  menusError,
  printMode = false,
}) {
  const { restaurantContext } = useContext(GlobalContext);
  const restaurantData =
    restaurantContext?.restaurantData || initialRestaurantData;
  const { address, phone, phoneHref } = buildSiteContactSummary(restaurantData);
  const cardSections = buildRuntimeCardSections(restaurantData);
  const Content = printMode ? "div" : "main";

  return (
    <div className="la-home la-menu">
      {!printMode ? <NavComponent items={navigationItems} /> : null}

      <Content>
        <section className="la-shell border-b border-[rgba(197,155,85,0.22)] pb-9 tablet:pb-10 desktop:pb-12">
          <div
            className="grid gap-12 min-[1100px]:grid-cols-[0.78fr_1.22fr] min-[1100px]:items-center"
            data-print-menu-intro
          >
            <div>
              <h1
                className="la-home__display text-[58px] leading-[0.88] tracking-[-0.035em] text-[var(--la-burgundy)] tablet:text-[72px] desktop:text-[102px]"
                data-print-menu-heading
              >
                Carte & {!printMode ? <br /> : null}
                <span className="text-[var(--la-gold)]">Menus</span>
              </h1>

              <p
                className="mt-7 text-[18px] leading-[1.48] text-[rgba(86,57,44,0.88)] desktop:text-[19px]"
                data-print-menu-intro-copy
              >
                Une carte généreuse, fidèle à l’esprit brasserie. Des produits
                de saison, des plats faits maison, des desserts gourmands et nos
                glaces artisanales pour toutes vos envies.
              </p>

              <p
                className="mt-5 text-[18px] leading-[1.48] text-[rgba(86,57,44,0.88)] desktop:text-[19px]"
                data-print-menu-intro-copy
              >
                À deux pas de l’Opéra, au cœur de Limoges.
              </p>

              {!printMode ? (
                <div className="mt-9 flex flex-col gap-4 min-[560px]:flex-row">
                  <ActionLinkComponent
                    href="/reservations"
                    className="min-[560px]:min-w-[220px]"
                  >
                    Réserver une table
                  </ActionLinkComponent>
                  <ActionLinkComponent
                    href="#menu-categories"
                    secondary
                    className="min-[560px]:min-w-[220px]"
                  >
                    Voir les suggestions
                  </ActionLinkComponent>
                </div>
              ) : null}
            </div>

            {!printMode ? (
              <div className="relative min-[1100px]:pl-10">
                <div className="absolute right-0 top-0 hidden h-[170px] w-[160px] desktop:block">
                  <HeroOrnamentComponent />
                </div>

                <div className="la-hero-media relative mx-auto max-w-[860px] min-[1100px]:mr-0">
                  <div className="la-hero-media__main relative overflow-hidden border border-[rgba(197,155,85,0.16)] bg-white/70 shadow-[0_20px_40px_rgba(82,49,33,0.12)] min-[1100px]:ml-[85px]">
                    <div
                      className="relative"
                      style={{ aspectRatio: "0.94 / 1" }}
                    >
                      <StaticPhoto
                        src="/img/hero/1-768.webp"
                        alt="Le bar des Artistes"
                        sizes="(max-width: 1099px) 100vw, 720px"
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  <div className="la-hero-media__thumbs mt-5 grid gap-5 min-[720px]:grid-cols-2 min-[1100px]:mt-0">
                    <div className="la-home__overlay-photo relative overflow-hidden bg-white min-[1100px]:absolute min-[1100px]:left-0 min-[1100px]:top-[290px] min-[1100px]:w-[214px]">
                      <div
                        className="relative"
                        style={{ aspectRatio: "0.82 / 1" }}
                      >
                        <StaticPhoto
                          src="/img/dishes/1-768.webp"
                          alt="Suggestion de carpaccio"
                          sizes="(max-width: 719px) 100vw, 214px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="la-home__overlay-photo relative overflow-hidden bg-white min-[1100px]:absolute min-[1100px]:bottom-[14px] min-[1100px]:right-[-18px] min-[1100px]:w-[248px]">
                      <div
                        className="relative"
                        style={{ aspectRatio: "0.84 / 1" }}
                      >
                        <StaticPhoto
                          src="/img/hero/2-768.webp"
                          alt="Façade des Artistes"
                          sizes="(max-width: 719px) 100vw, 248px"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {!printMode ? (
          <section
            id="menu-categories"
            className="la-shell pb-10 pt-7 tablet:pb-12 desktop:pb-14"
          >
            <div className="la-menu__category-grid custom-scrollbar">
              {categoryTabs.map((item) => (
                <MenuCategoryTab key={item.id} item={item} />
              ))}
            </div>
          </section>
        ) : null}

        {/* <section
          id="menu-highlights"
          className="la-shell pb-10 pt-1 tablet:pb-12 desktop:pb-14"
        >
          <div className="la-home__framed-section la-home__framed-section--title-absolute la-menu__framed-section">
            <div className="la-home__framed-heading la-home__framed-heading--absolute la-menu__title-band">
              <div className="la-home__framed-title-row la-home__framed-title-row--with-lines la-menu__title-band">
                <h2 className="la-home__section-title">Aperçu de la carte</h2>
              </div>
            </div>

            <div className="la-home__framed-content px-3 pb-6 pt-4 tablet:px-5 desktop:px-7">
              <div className="grid gap-5 min-[700px]:grid-cols-2 desktop:grid-cols-4">
                {highlightItems.map((item) => (
                  <HighlightCard key={item.title} item={item} />
                ))}
              </div>
            </div>
          </div>
        </section> */}

        <section className="la-shell pb-8 pt-1 tablet:pb-10 desktop:pb-12">
          <MenuSectionMarker eyebrow="Brasserie" title="La carte" />
          {cardSections.length ? (
            <div className="la-menu__sections-stack">
              {cardSections.map((column) => (
                <MenuListCard key={column.id} column={column} />
              ))}
            </div>
          ) : (
            <p className="py-8 text-center text-[16px] text-[rgba(86,57,44,0.86)]">
              La carte est en cours de création
            </p>
          )}
        </section>

        <section
          className="la-shell pb-10 pt-1 tablet:pb-12 desktop:pb-14"
          data-print-menus-section={printMode && cardSections.length ? "true" : undefined}
        >
          <MenuSectionMarker eyebrow="Formules" title="Les menus" />
          {menusLoading && <p className="py-8 text-center" role="status">Chargement des menus…</p>}
          {menusError && (
            <p className="py-8 text-center" role="status">
              Les menus sont temporairement indisponibles.
            </p>
          )}
          {!menusLoading && !menusError && menus.length === 0 && (
            <p className="py-8 text-center">Aucun menu publié pour le moment.</p>
          )}
          {menus.length > 0 && (
            <div className="la-menu__offers-grid">
              {menus.map((menu) => <FormulaStrip key={menu.id} {...menu} />)}
            </div>
          )}
        </section>

        {!printMode ? (
          <section className="la-shell pb-10 pt-1 tablet:pb-12 desktop:pb-14">
            <div className="la-home__framed-section la-home__framed-section--title-absolute la-menu__qualities-frame">
              <div className="la-home__framed-heading la-home__framed-heading--absolute la-menu__title-band">
                <div className="la-home__framed-title-row la-home__framed-title-row--with-lines la-menu__title-band">
                  <h2 className="la-home__section-title la-menu__qualities-title">
                    L’esprit brasserie, tout simplement
                  </h2>
                </div>
              </div>

              <div className="la-home__framed-content px-4 pb-4 pt-4 tablet:px-6 desktop:px-8">
                <div className="grid min-[900px]:grid-cols-4">
                  {qualityItems.map((item, index) => (
                    <QualityCard key={item.title} item={item} index={index} />
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {!printMode ? (
          <ReservationCtaComponent
            phone={phone}
            phoneHref={phoneHref}
            buttonLabel="Réserver une table"
            note="Réservation conseillée, notamment le week-end et les soirs de spectacle."
          />
        ) : null}
      </Content>

      {!printMode ? <FooterComponent /> : null}
    </div>
  );
}
