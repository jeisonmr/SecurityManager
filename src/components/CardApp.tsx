import { Link } from "react-router";

export interface CardAppProps {
  title: string;
  description: string;
  icon: string;
  listItems: string[];
  href: string;
}

const CardApp = ({ title, description, icon, listItems, href }: CardAppProps) => {
  return (
    <Link to={href}>
      <article className="card-app h-full w-full flex flex-col justify-center gap-2 border border-gray-95 rounded-lg p-2 hover:border-green duration-200 bg-black-70 hover:-translate-y-0.5 group">
        <img 
          className="w-4 h-4 group-hover:scale-110 transition-transform duration-200"
          src={icon} 
          alt={title} 
          width={48}
          height={48}
          loading="lazy"
          aria-hidden="true"
        />
        <h3 className="font-primary-900 text-txt-title2 text-white-50">
          {title}
        </h3>
        <p className="font-primary-300 text-txt-title3 text-gray-70 leading-3">
          {description}
        </p>
        <p>
          <ul className="font-primary-300 text-txt-title4 text-gray-70 list-disc list-inside space-y-1">
            {listItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </p>
      </article>
    </Link>
  )
}

export default CardApp