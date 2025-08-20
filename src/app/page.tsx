export default function Home() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-200">
      <div className="bg-white rounded-xl p-6 w-80 shadow-md">
        <div className="flex justify-between text-sm text-gray-500 mb-4">
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </div>

        <h1 className="text-lg font-semibold text-blue-800 mb-2">List Tailwind</h1>

        <div className="flex justify-between text-xs text-gray-600 mb-4">
          <span>s</span>
          <span>m</span>
          <span>t</span>
          <span>w</span>
          <span>t</span>
          <span>f</span>
          <span>s</span>
        </div>
        <div className="flex justify-between text-xs text-gray-400 mb-4">
          <span>24</span>
          <span>25</span>
          <span>26</span>
          <span>27</span>
          <span>28</span>
          <span>29</span>
          <span>30</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center text-white text-xs">✓</div>
              <span className="line-through font-medium text-gray-600">take out the trash</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">9:00 AM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-green-600 rounded-full flex items-center justify-center text-white text-xs">✓</div>
              <span className="line-through font-medium text-gray-600">do homework</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">12:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
              <span className="text-gray-600">go to grocery store</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">1:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
              <span className="text-gray-600">run 5 kilometers</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">4:20 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
              <span className="text-gray-600">load the dishwasher</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">9:00 PM</span>
          </div>

          <div className="flex items-center justify-between bg-blue-100 rounded-md px-3 py-2">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-gray-400 rounded-full"></div>
              <span className="text-gray-600">take out the trash</span>
            </div>
            <span className="text-xs font-semibold text-gray-600">9:00 AM</span>
          </div>
        </div>
      </div>
    </div>
  );
}
