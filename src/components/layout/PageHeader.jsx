const PageHeader = ({ title, description, children }) => {
  return (
    <div className="mb-8">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{title}</h1>
          {description && (
            <p className="text-gray-600">{description}</p>
          )}
        </div>
        {children && <div className="flex gap-3">{children}</div>}
      </div>
    </div>
  );
};

export default PageHeader;
