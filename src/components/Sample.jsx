import { useEffect, useRef, useState } from "react";
import { job, rooms, money } from "../config/job.mjs";

const views = [
  ["estimate", "Estimate"],
  ["proposal", "Customer proposal"],
  ["work-order", "Crew work order"],
];
function Document({ id, title }) {
  const internal = id === "estimate";
  const crew = id === "work-order";
  return (
    <div className="paper">
      <h2>{title}</h2>
      <p>
        {job.contractor} for {job.customer}
      </p>
      <p>
        {crew
          ? "Approved scope · Revision 2"
          : internal
            ? "Internal pricing · No additional tax or fees"
            : "Revision 2 · Awaiting confirmation"}
      </p>
      <dl className="ledger">
        {rooms.map((room, i) => (
          <div key={room.name}>
            <dt>
              <strong>{room.name}</strong>
              <br />
              {room.scope}
              {i === 0 && (
                <p>
                  Fill and sand beside the door before painting. Two coats on
                  walls and ceiling.
                </p>
              )}
              {i === 1 && (
                <p>
                  <strong>Not Included</strong> — {job.excluded}
                </p>
              )}
              {crew && i === 0 && (
                <p>
                  Wall paint, {job.living.wallPaint} gallons. Ceiling paint,{" "}
                  {job.living.ceilingPaint} gallons.
                </p>
              )}
            </dt>
            {internal && (
              <dd>
                {room.hours} h labor
                <br />
                {money(room.materials)} materials
              </dd>
            )}
          </div>
        ))}
      </dl>
      {internal && (
        <dl className="ledger">
          <div>
            <dt>
              {job.hours} hours at {money(job.rate)}/hr
            </dt>
            <dd>{money(job.labor)}</dd>
          </div>
          <div>
            <dt>Materials</dt>
            <dd>{money(job.materials)}</dd>
          </div>
          <div>
            <dt>Total cost</dt>
            <dd>{money(job.cost)}</dd>
          </div>
          <div>
            <dt>
              {job.markup}% markup · {job.margin}% gross margin
            </dt>
            <dd>{money(job.profit)} profit</dd>
          </div>
        </dl>
      )}
      {!crew && (
        <dl className="ledger">
          <div>
            <dt>
              <strong>Project total</strong>
            </dt>
            <dd>{money(job.price)}</dd>
          </div>
        </dl>
      )}
      {id === "proposal" && (
        <p>
          Sample terms — {money(job.deposit)} deposit on acceptance,{" "}
          {money(job.balance)} due at completion. On a live proposal Alex could
          confirm this version in the browser.
        </p>
      )}
    </div>
  );
}

export default function Sample() {
  const [selected, select] = useState(null);
  const tabs = useRef([]);
  useEffect(() => {
    const sync = () => {
      const i = views.findIndex(([id]) => "#" + id === location.hash);
      select(Math.max(0, i));
      if (i >= 0)
        requestAnimationFrame(() =>
          tabs.current[i]?.parentElement.scrollIntoView(),
        );
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function choose(i) {
    select(i);
    history.replaceState(null, "", "#" + views[i][0]);
    tabs.current[i].focus({ preventScroll: true });
  }
  function move(event, i) {
    const index = {
      ArrowRight: (i + 1) % 3,
      ArrowLeft: (i + 2) % 3,
      Home: 0,
      End: 2,
    }[event.key];
    if (index !== undefined) {
      event.preventDefault();
      choose(index);
    }
  }
  return (
    <>
      {selected !== null && (
        <div role="tablist" aria-label="Document view">
          {views.map(([id, title], i) => (
            <button
              key={id}
              id={"tab-" + id}
              role="tab"
              ref={(el) => {
                tabs.current[i] = el;
              }}
              aria-selected={i === selected}
              aria-controls={id}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => choose(i)}
              onKeyDown={(e) => move(e, i)}
            >
              {title}
            </button>
          ))}
        </div>
      )}
      {views.map(([id, title], i) => (
        <section
          key={id}
          id={id}
          hidden={selected !== null && i !== selected}
          {...(selected === null
            ? {}
            : {
                role: "tabpanel",
                tabIndex: 0,
                "aria-labelledby": "tab-" + id,
              })}
        >
          <Document id={id} title={title} />
        </section>
      ))}
    </>
  );
}
