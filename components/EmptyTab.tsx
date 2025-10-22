interface EmptyTabProps {
  title: string;
}

export function EmptyTab({ title }: EmptyTabProps) {
  return (
    <div className="h-full flex flex-col items-center justify-center bg-[#f5f5f7] px-6">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-200 rounded-full flex items-center justify-center">
          <div className="w-16 h-16 bg-gray-300 rounded-full" />
        </div>
        <h2 className="text-2xl mb-2">{title}</h2>
        <p className="text-gray-500">功能开发中...</p>
      </div>
    </div>
  );
}
