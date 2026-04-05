const DashboardTitle = ({title,subTitle}) => {
  return (
    <div className="space-y-2 transition-colors duration-500 transform">
      <h1 className="text-2xl md:text-4xl font-bold bg-linear-to-r from-teal-600 via-teal-800 to-teal-900 dark:bg-linear-to-r dark:from-teal-400 dark:via-teal-500 dark:to-teal-600  bg-clip-text text-transparent">
        {title}
      </h1>
      <p className="text-sm text-gray-600 dark:text-gray-400 max-w-xl">
        {subTitle}
       
      </p>
    </div>
  );
};

export default DashboardTitle;
