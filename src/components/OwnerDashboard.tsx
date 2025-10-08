import { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { mockRestaurants, mockReservations, mockReviews } from '../lib/mockData';
import { AppBackground } from './AppBackground';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import {
  LogOut,
  Store,
  Calendar,
  Star,
  TrendingUp,
  Users,
  DollarSign,
  Plus,
  Check,
  X,
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

export function OwnerDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  // Mock: Owner's restaurants
  const ownerRestaurants = mockRestaurants.filter((r) => r.ownerId === user?.id);

  // Mock: Reservations for owner's restaurants
  const ownerReservations = mockReservations.filter((res) =>
    ownerRestaurants.some((r) => r.id === res.restaurantId)
  );

  // Mock: Reviews for owner's restaurants
  const ownerReviews = mockReviews.filter((rev) =>
    ownerRestaurants.some((r) => r.id === rev.restaurantId)
  );

  const handleAcceptReservation = (id: string) => {
    toast.success('Reservation accepted!');
  };

  const handleRejectReservation = (id: string) => {
    toast.error('Reservation rejected');
  };

  const handleAddOffer = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Offer added successfully!');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Event added successfully!');
  };

  // Analytics
  const totalReservations = ownerReservations.length;
  const confirmedReservations = ownerReservations.filter((r) => r.status === 'confirmed').length;
  const totalReviews = ownerReviews.length;
  const avgRating =
    totalReviews > 0
      ? (ownerReviews.reduce((acc, r) => acc + r.rating, 0) / totalReviews).toFixed(1)
      : '0';

  return (
    <AppBackground>
      {/* Header */}
      <div className="bg-white/70 backdrop-blur-md border-b border-orange-200/50 sticky top-0 z-40 shadow-lg shadow-orange-200/30">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={user?.avatar} />
                <AvatarFallback>{user?.name?.[0]}</AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">{user?.name}</h2>
                <p className="text-sm text-muted-foreground">Restaurant Owner</p>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="restaurants">Restaurants</TabsTrigger>
            <TabsTrigger value="reservations">Reservations</TabsTrigger>
            <TabsTrigger value="offers">Offers & Events</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <Store className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                  <div className="text-2xl font-semibold">{ownerRestaurants.length}</div>
                  <p className="text-sm text-muted-foreground">Restaurants</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Calendar className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-semibold">{totalReservations}</div>
                  <p className="text-sm text-muted-foreground">Reservations</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-semibold">{avgRating}</div>
                  <p className="text-sm text-muted-foreground">Avg Rating</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Users className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-semibold">{totalReviews}</div>
                  <p className="text-sm text-muted-foreground">Reviews</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Reservations */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Reservations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ownerReservations.slice(0, 5).map((reservation) => (
                  <div
                    key={reservation.id}
                    className="flex items-center justify-between p-3 border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">{reservation.userName}</p>
                      <p className="text-sm text-muted-foreground">
                        {reservation.restaurantName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {reservation.date} at {reservation.time} • {reservation.guests} guests
                      </p>
                    </div>
                    <Badge
                      variant={
                        reservation.status === 'confirmed'
                          ? 'default'
                          : reservation.status === 'pending'
                          ? 'secondary'
                          : 'destructive'
                      }
                    >
                      {reservation.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Reviews */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ownerReviews.slice(0, 5).map((review) => (
                  <div key={review.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <img
                          src={review.userAvatar}
                          alt={review.userName}
                          className="w-8 h-8 rounded-full"
                        />
                        <div>
                          <p className="font-medium text-sm">{review.userName}</p>
                          <p className="text-xs text-muted-foreground">{review.restaurantName}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-medium">{review.rating}</span>
                      </div>
                    </div>
                    <p className="text-sm">{review.comment}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="restaurants" className="space-y-4">
            {ownerRestaurants.map((restaurant) => (
              <Card key={restaurant.id}>
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-24 h-24 object-cover rounded"
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{restaurant.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {restaurant.cuisine.join(', ')}
                          </p>
                        </div>
                        <Badge
                          variant={restaurant.status === 'approved' ? 'default' : 'secondary'}
                        >
                          {restaurant.status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 mt-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{restaurant.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {restaurant.reviewCount} reviews
                        </span>
                        <span className="text-sm">
                          {restaurant.sentimentScore.positive}% positive
                        </span>
                      </div>
                      {restaurant.badges.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {restaurant.badges.map((badge) => (
                            <Badge key={badge.id} variant="secondary" className="text-xs">
                              {badge.icon} {badge.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="reservations" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Manage Reservations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {ownerReservations.map((reservation) => (
                  <div key={reservation.id} className="p-4 border rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <p className="font-medium">{reservation.userName}</p>
                        <p className="text-sm text-muted-foreground">
                          {reservation.restaurantName}
                        </p>
                        <p className="text-sm mt-1">
                          📅 {reservation.date} at {reservation.time}
                        </p>
                        <p className="text-sm">👥 {reservation.guests} guests</p>
                        {reservation.specialRequests && (
                          <p className="text-sm text-muted-foreground mt-1">
                            Note: {reservation.specialRequests}
                          </p>
                        )}
                      </div>
                      <Badge
                        variant={
                          reservation.status === 'confirmed'
                            ? 'default'
                            : reservation.status === 'pending'
                            ? 'secondary'
                            : 'destructive'
                        }
                      >
                        {reservation.status}
                      </Badge>
                    </div>
                    {reservation.status === 'pending' && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1"
                          onClick={() => handleAcceptReservation(reservation.id)}
                        >
                          <Check className="w-4 h-4 mr-2" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="flex-1"
                          onClick={() => handleRejectReservation(reservation.id)}
                        >
                          <X className="w-4 h-4 mr-2" />
                          Reject
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="offers" className="space-y-6">
            {/* Add Offer Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Offer</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddOffer} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Restaurant</Label>
                    <select className="w-full px-3 py-2 border rounded-lg bg-input-background">
                      {ownerRestaurants.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Title</Label>
                      <Input placeholder="e.g., 20% Off" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Discount</Label>
                      <Input placeholder="e.g., 20%" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Offer details..." required />
                  </div>
                  <div className="space-y-2">
                    <Label>Valid Until</Label>
                    <Input type="date" required />
                  </div>
                  <Button type="submit" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Offer
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Add Event Form */}
            <Card>
              <CardHeader>
                <CardTitle>Add New Event</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddEvent} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Restaurant</Label>
                    <select className="w-full px-3 py-2 border rounded-lg bg-input-background">
                      {ownerRestaurants.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label>Event Title</Label>
                    <Input placeholder="e.g., Live Music Night" required />
                  </div>
                  <div className="space-y-2">
                    <Label>Description</Label>
                    <Textarea placeholder="Event details..." required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input type="date" required />
                    </div>
                    <div className="space-y-2">
                      <Label>Time</Label>
                      <Input type="time" required />
                    </div>
                  </div>
                  <Button type="submit" className="w-full">
                    <Plus className="w-4 h-4 mr-2" />
                    Add Event
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardContent className="p-4 text-center">
                  <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-semibold">{confirmedReservations}</div>
                  <p className="text-sm text-muted-foreground">Confirmed Reservations</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <Star className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                  <div className="text-2xl font-semibold">{avgRating}</div>
                  <p className="text-sm text-muted-foreground">Average Rating</p>
                </CardContent>
              </Card>
            </div>

            {ownerRestaurants.map((restaurant) => (
              <Card key={restaurant.id}>
                <CardHeader>
                  <CardTitle>{restaurant.name} Analytics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-semibold">{restaurant.rating}</div>
                      <p className="text-sm text-muted-foreground">Rating</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-semibold">{restaurant.reviewCount}</div>
                      <p className="text-sm text-muted-foreground">Reviews</p>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-semibold">
                        {restaurant.sentimentScore.positive}%
                      </div>
                      <p className="text-sm text-muted-foreground">Positive</p>
                    </div>
                  </div>

                  {/* Sentiment Breakdown */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Positive Reviews</span>
                      <span className="font-medium text-green-600">
                        {restaurant.sentimentScore.positive}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: `${restaurant.sentimentScore.positive}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Negative Reviews</span>
                      <span className="font-medium text-red-600">
                        {restaurant.sentimentScore.negative}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{ width: `${restaurant.sentimentScore.negative}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </AppBackground>
  );
}
